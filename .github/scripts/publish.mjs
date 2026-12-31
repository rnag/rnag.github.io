// Publishes tech-tips posts to Dev.to and Medium, and records the new post ids
// in each post's front matter so later runs don't create duplicates.
//
// Usage (from the repository root):
//   node .github/scripts/publish.mjs --since <git-sha>   # posts changed since a commit
//   node .github/scripts/publish.mjs <file.md> ...       # specific posts
//   node .github/scripts/publish.mjs --all --dry-run     # preview every post
//
// Options:
//   --dry-run    Post nothing; check the tokens (if set) and report what would happen.
//   --out <dir>  Write the rendered Markdown for each platform to <dir>.
//
// Environment: DEVTO_TOKEN, MEDIUM_ACCESS_TOKEN

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import yaml from 'js-yaml';

const POSTS_DIR = '_posts/tech-tips';
const SITE_URL = 'https://ritviknag.com';
const RAW_URL = 'https://raw.githubusercontent.com/rnag/rnag.github.io/main/';
const MEDIUM_HANDLE = '@ritviknag';
const DEVTO_HANDLE = 'ritvik-nag';
const TIMEOUT_MS = 30_000;

const RELATIVE_IMAGE =
  /!\[(.*)]\((?!.*?:\/\/)([^ ]*?) *?( (?:'.*'|".*"))? *?\)( *\{ *:? *(?:width|height) *[:=] *["'0-9%A-Za-z]+ *;? *})?/g;

// ---------------------------------------------------------------- parsing

export function parsePost(source) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/.exec(source);
  if (!match) throw new Error('No front matter found');

  const content = match[2]
    .split(/\r?\n/)
    .filter((line) => !line.startsWith('{%'))
    .join('\n')
    .trim();

  return { data: yaml.load(match[1]) ?? {}, content };
}

/** Sets `section.key` by editing text, so comments and formatting survive. */
export function setFrontMatterValue(source, section, key, value) {
  const eol = source.includes('\r\n') ? '\r\n' : '\n';
  const lines = source.split(/\r?\n/);
  const end = lines.indexOf('---', 1);
  if (lines[0] !== '---' || end === -1) throw new Error('No front matter found');

  const start = lines.findIndex((line, i) => i < end && line.startsWith(`${section}:`));
  if (start === -1) {
    lines.splice(end, 0, `${section}:`, `  ${key}: ${value}`);
    return lines.join(eol);
  }
  if (!/^[^:]+:\s*(#.*)?$/.test(lines[start])) {
    throw new Error(`Cannot add ${section}.${key}: "${section}" is not a block mapping`);
  }

  let indent = null;
  for (let i = start + 1; i < end && /^(\s|$)/.test(lines[i]); i++) {
    const child = /^(\s+)([^\s#-][^:]*):/.exec(lines[i]);
    if (!child) continue;
    indent ??= child[1];
    if (child[1] === indent && child[2] === key) {
      lines[i] = `${indent}${key}: ${value}`;
      return lines.join(eol);
    }
  }

  lines.splice(start + 1, 0, `${indent ?? '  '}${key}: ${value}`);
  return lines.join(eol);
}

// ---------------------------------------------------------------- rendering

const asList = (value) => (value == null ? [] : [value].flat().map(String));

export function canonicalUrl(filePath, data) {
  const slug = path.basename(filePath, '.md').slice('YYYY-MM-DD-'.length);
  return [SITE_URL, ...asList(data.categories), slug].join('/');
}

export function absoluteImageUrls(content) {
  return content.replace(
    RELATIVE_IMAGE,
    (_match, alt, imagePath, title = '') =>
      imagePath ? `![${alt}](${RAW_URL}${imagePath.replace(/^\/+/, '')}${title})` : _match,
  );
}

const tableCells = (row) =>
  row
    .trim()
    .replace(/^\||(?<!\\)\|$/g, '')
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replaceAll('\\|', '|'));

/** One bullet per row: `- **first cell** (Header: value; ...): description` */
function listItem(headers, row) {
  const [label, ...values] = tableCells(row);
  const names = headers.slice(1);
  const description = /^(what it does|description|notes)$/i.test(names.at(-1) ?? '')
    ? values[names.length - 1]
    : null;
  if (description !== null) names.pop();

  const pairs = names.map((name, i) => values[i] && `${name}: ${values[i]}`).filter(Boolean);
  let item = `- **${label}**`;
  if (pairs.length === 1 && !description && headers.length === 2) item += `: ${values[0]}`;
  else if (pairs.length) item += ` (${pairs.join('; ')})`;
  return description ? `${item}: ${description}` : item;
}

/** Medium has no tables, so each one is rewritten as a bulleted list. */
export function tablesToLists(content) {
  const lines = content.split('\n');
  const output = [];
  let fence = null;

  for (let i = 0; i < lines.length; i++) {
    const marker = /^\s*(`{3,}|~{3,})/.exec(lines[i])?.[1];
    if (marker) {
      if (!fence) fence = marker;
      else if (marker.startsWith(fence)) fence = null;
    }

    const isHeader =
      !fence &&
      lines[i].trim().startsWith('|') &&
      /^\s*\|(\s*:?-+:?\s*\|)+\s*$/.test(lines[i + 1] ?? '');
    if (!isHeader) {
      output.push(lines[i]);
      continue;
    }

    const headers = tableCells(lines[i]);
    for (i += 2; lines[i]?.trim().startsWith('|'); i++) {
      output.push(listItem(headers, lines[i]));
    }
    i--;
  }

  return output.join('\n');
}

export function renderContent(platform, filePath, { data, content }) {
  const date = new Date(path.basename(filePath).slice(0, 10)).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  let body = absoluteImageUrls(content);
  let action = 'add a reaction or two';
  let follow = `[\`${DEVTO_HANDLE}\`](https://dev.to/${DEVTO_HANDLE})`;

  if (platform === 'medium') {
    const heading = [`# ${data.title}`, data.excerpt && `## ${data.excerpt}`].filter(Boolean);
    body = [...heading, tablesToLists(body)].join('\n\n');
    action = 'leave a few claps';
    follow = `[\`${MEDIUM_HANDLE}\`](https://medium.com/${MEDIUM_HANDLE})`;
  }

  return [
    body,
    `As always, thanks for reading. If you liked the article please ${action} so other users can find it more easily. Also feel free to give me a follow at ${follow} to stay up to date with any articles I publish.`,
    `_Originally published at [${SITE_URL}](${canonicalUrl(filePath, data)}) on ${date}._`,
  ].join('\n\n---\n\n');
}

// ---------------------------------------------------------------- decisions

/** The parts of a post that end up on Dev.to. */
const published = (filePath, { data, content }) => ({
  title: data.title,
  excerpt: data.excerpt,
  url: canonicalUrl(filePath, data),
  tags: asList(data.dev_to?.tags),
  draft: data.published === false,
  content,
});

function skipReason(data) {
  if (data.published === false) return 'published: false';
  if (!data.title) return 'no title';
  const placeholders = [data.excerpt, ...asList(data.tags), ...asList(data.dev_to?.tags)];
  if (placeholders.some((v) => String(v).trim() === 'TODO')) return 'still has TODO placeholders';
  return null;
}

/**
 * Decides what to do with one post.
 * `previous` is `{ filePath, post }` as of the last push, or null to treat it as changed.
 */
export function plan(filePath, post, previous = null) {
  const { data } = post;
  const reason = skipReason(data);
  if (reason) {
    return { devto: { action: 'skip', reason }, medium: { action: 'skip', reason } };
  }

  const unchanged =
    previous !== null &&
    isDeepStrictEqual(published(previous.filePath, previous.post), published(filePath, post));

  let devto = { action: 'create' };
  if (data.dev_to?.id) {
    devto = unchanged ? { action: 'skip', reason: 'content unchanged' } : { action: 'update' };
  }

  let medium = { action: 'create' };
  if (data.medium?.skip) {
    medium = { action: 'skip', reason: 'medium.skip is set' };
  } else if (data.medium?.id) {
    medium = unchanged
      ? { action: 'skip', reason: 'content unchanged' }
      : { action: 'skip', reason: 'Medium has no update API', manual: true };
  }

  return { devto, medium };
}

export function devtoTagError(data) {
  const tags = asList(data.dev_to?.tags);
  if (tags.length > 4) return `dev_to.tags has ${tags.length} tags; Dev.to allows at most 4`;
  const bad = tags.filter((tag) => !/^[A-Za-z0-9]+$/.test(tag));
  if (bad.length) return `dev_to.tags must be letters and digits only: ${bad.join(', ')}`;
  return null;
}

// ---------------------------------------------------------------- APIs

async function request(url, { headers, method = 'GET', body } = {}) {
  const response = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': 'tech-tips-publisher',
      ...headers,
    },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  const text = await response.text();
  if (!response.ok) {
    throw new Error(`${method} ${url} returned ${response.status}: ${text.slice(0, 300)}`);
  }
  return JSON.parse(text);
}

const devtoApi = (route, options) =>
  request(`https://dev.to/api${route}`, {
    ...options,
    headers: {
      'api-key': process.env.DEVTO_TOKEN,
      Accept: 'application/vnd.forem.api-v1+json',
    },
  });

const mediumApi = (route, options) =>
  request(`https://api.medium.com/v1${route}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${process.env.MEDIUM_ACCESS_TOKEN}`,
      Accept: 'application/json',
    },
  });

function devtoArticle(filePath, post) {
  return {
    title: post.data.title,
    description: post.data.excerpt?.trim(),
    body_markdown: renderContent('devto', filePath, post),
    canonical_url: canonicalUrl(filePath, post.data),
    tags: asList(post.data.dev_to?.tags),
  };
}

const platforms = {
  devto: {
    name: 'Dev.to',
    token: 'DEVTO_TOKEN',
    section: 'dev_to',
    checkToken: () => devtoApi('/users/me'),
    async create(filePath, post) {
      const article = { ...devtoArticle(filePath, post), published: true };
      const { id, url } = await devtoApi('/articles', { method: 'POST', body: { article } });
      return { id, url, value: String(id) };
    },
    // `published` is left out so an update never changes the article's visibility.
    async update(filePath, post) {
      const article = devtoArticle(filePath, post);
      const { id } = post.data.dev_to;
      const { url } = await devtoApi(`/articles/${id}`, { method: 'PUT', body: { article } });
      return { id, url };
    },
  },
  medium: {
    name: 'Medium',
    token: 'MEDIUM_ACCESS_TOKEN',
    section: 'medium',
    checkToken: () => mediumApi('/me'),
    async create(filePath, post) {
      const { data: user } = await mediumApi('/me');
      const { data } = await mediumApi(`/users/${user.id}/posts`, {
        method: 'POST',
        body: {
          title: post.data.title,
          content: renderContent('medium', filePath, post),
          contentFormat: 'markdown',
          tags: asList(post.data.tags),
          canonicalUrl: canonicalUrl(filePath, post.data),
          publishStatus: 'draft',
          license: 'all-rights-reserved',
        },
      });
      // Quoted: an all-digit or "1e5"-like id would otherwise be read as a number.
      return { id: data.id, url: data.url, value: JSON.stringify(data.id) };
    },
  },
};

// ---------------------------------------------------------------- git

const git = (...args) =>
  execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

function commitExists(sha) {
  try {
    git('cat-file', '-e', `${sha}^{commit}`);
    return true;
  } catch {
    return false;
  }
}

/** Posts added, modified or renamed since `sha`, with their earlier versions. */
function changedSince(sha) {
  let base = sha;
  if (!commitExists(base)) {
    console.warn(`Commit ${sha} is not available (force push?); comparing with HEAD~1.`);
    base = 'HEAD~1';
  }

  const fields = git('diff', '--name-status', '-z', '-M', '--diff-filter=AMR', base, 'HEAD', '--', POSTS_DIR)
    .split('\0')
    .filter(Boolean);

  const changes = [];
  while (fields.length) {
    const status = fields.shift()[0];
    const oldPath = fields.shift();
    const filePath = status === 'R' ? fields.shift() : oldPath;
    if (!filePath.endsWith('.md')) continue;

    let previous = null;
    if (status !== 'A') {
      try {
        previous = { filePath: oldPath, post: parsePost(git('show', `${base}:${oldPath}`)) };
      } catch {
        // Unreadable earlier version: treat the post as changed.
      }
    }
    changes.push({ filePath, previous });
  }
  return changes;
}

// ---------------------------------------------------------------- main

function summarize(line) {
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `- ${line}\n`);
  }
}

function warn(message) {
  console.log(process.env.GITHUB_ACTIONS ? `::warning::${message}` : `WARNING: ${message}`);
}

async function publish(filePath, previous, { dryRun, out }) {
  const post = parsePost(fs.readFileSync(filePath, 'utf8'));
  const actions = plan(filePath, post, previous);

  if (actions.devto.action !== 'skip') {
    const error = devtoTagError(post.data);
    if (error) throw new Error(error);
  }

  const failures = [];
  for (const [key, { action, reason, manual }] of Object.entries(actions)) {
    const platform = platforms[key];
    const label = `${path.basename(filePath)} -> ${platform.name}`;

    if (out && !skipReason(post.data)) {
      fs.mkdirSync(out, { recursive: true });
      const file = path.join(out, `${path.basename(filePath, '.md')}.${key}.md`);
      fs.writeFileSync(file, renderContent(key, filePath, post));
    }

    if (manual) warn(`${label}: not updated (${reason}). Edit the Medium post by hand.`);
    if (action === 'skip') {
      summarize(`${label}: skipped (${reason})`);
      continue;
    }
    if (dryRun) {
      summarize(`${label}: would ${action}`);
      continue;
    }

    try {
      const { id, url, value } = await platform[action](filePath, post);
      summarize(`${label}: ${action}d, id ${id}, ${url}`);
      // Saved right away so a later failure can't lead to a duplicate.
      if (action === 'create') {
        const source = fs.readFileSync(filePath, 'utf8');
        fs.writeFileSync(filePath, setFrontMatterValue(source, platform.section, 'id', value));
      }
    } catch (error) {
      const hint =
        error.name === 'TimeoutError' && action === 'create'
          ? ` (timed out: check ${platform.name} before re-running, the post may exist)`
          : '';
      failures.push(`${platform.name}: ${error.message}${hint}`);
    }
  }

  if (failures.length) throw new Error(failures.join('; '));
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      since: { type: 'string' },
      all: { type: 'boolean' },
      'dry-run': { type: 'boolean' },
      out: { type: 'string' },
    },
  });
  const dryRun = values['dry-run'] ?? false;

  let targets = positionals.map((filePath) => ({ filePath, previous: null }));
  if (values.since) {
    targets = changedSince(values.since);
  } else if (values.all) {
    if (!dryRun) throw new Error('--all is only allowed together with --dry-run');
    targets = fs
      .readdirSync(POSTS_DIR)
      .filter((name) => name.endsWith('.md'))
      .map((name) => ({ filePath: path.join(POSTS_DIR, name), previous: null }));
  }

  for (const { token, name, checkToken } of Object.values(platforms)) {
    if (!process.env[token]) {
      if (!dryRun) throw new Error(`${token} is not set`);
      console.log(`${token} is not set; skipping the ${name} token check.`);
    } else if (dryRun) {
      await checkToken();
      summarize(`${name} token works`);
    }
  }

  if (!targets.length) console.log('No tech-tips posts to publish.');

  for (const { filePath, previous } of targets) {
    try {
      await publish(filePath, previous, { dryRun, out: values.out });
    } catch (error) {
      process.exitCode = 1;
      const message = `${path.basename(filePath)}: ${error.message}`;
      console.log(process.env.GITHUB_ACTIONS ? `::error::${message}` : `ERROR: ${message}`);
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
