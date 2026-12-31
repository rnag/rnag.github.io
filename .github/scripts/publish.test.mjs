import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  absoluteImageUrls,
  canonicalUrl,
  devtoTagError,
  parsePost,
  plan,
  renderContent,
  setFrontMatterValue,
  tablesToLists,
} from './publish.mjs';

const FILE = '_posts/tech-tips/2025-09-04-my-post.md';
const source = `---
title: "My Post"
excerpt: "About it"
categories:
  - tech-tips
tags:  # up to 5
  - python
dev_to:
  tags:  # up to 4
    - python
---

{% include tech-tips-head-notice.html %}

Hello
`;

const withIds = () =>
  setFrontMatterValue(setFrontMatterValue(source, 'dev_to', 'id', '123'), 'medium', 'id', '"abc"');

test('adds ids without disturbing anything else', () => {
  const updated = withIds();
  assert.equal(
    updated,
    source
      .replace('dev_to:\n', 'dev_to:\n  id: 123\n')
      .replace('    - python\n---', '    - python\nmedium:\n  id: "abc"\n---'),
  );
  assert.equal(parsePost(updated).data.dev_to.id, 123);
  assert.equal(parsePost(updated).data.medium.id, 'abc');
});

test('replaces an existing id and keeps CRLF line endings', () => {
  const crlf = withIds().replaceAll('\n', '\r\n');
  const updated = setFrontMatterValue(crlf, 'dev_to', 'id', '456');
  assert.equal(updated, crlf.replace('id: 123', 'id: 456'));
});

test('strips Liquid include lines', () => {
  assert.equal(parsePost(source).content, 'Hello');
});

test('builds the canonical URL from the file name', () => {
  assert.equal(canonicalUrl(FILE, parsePost(source).data), 'https://ritviknag.com/tech-tips/my-post');
});

test('makes relative image URLs absolute and drops size hints', () => {
  assert.equal(
    absoluteImageUrls('![a](/assets/images/x.png){: width="50%"}\n![b](https://e.com/y.png)'),
    '![a](https://raw.githubusercontent.com/rnag/rnag.github.io/main/assets/images/x.png)\n![b](https://e.com/y.png)',
  );
});

test('adds the title heading for Medium only', () => {
  const post = parsePost(source);
  assert.match(renderContent('medium', FILE, post), /^# My Post\n\n## About it\n\nHello\n\n---/);
  assert.match(renderContent('devto', FILE, post), /^Hello\n\n---/);
  assert.match(renderContent('devto', FILE, post), /on September 4, 2025\._$/);
});

const actions = (result) => [result.devto.action, result.medium.action];
const previous = (text) => ({ filePath: FILE, post: parsePost(text) });

test('creates a new post on both platforms', () => {
  assert.deepEqual(actions(plan(FILE, parsePost(source))), ['create', 'create']);
});

test('updates Dev.to and flags Medium when the content changes', () => {
  const edited = withIds().replace('Hello', 'Hello again');
  const result = plan(FILE, parsePost(edited), previous(withIds()));
  assert.deepEqual(actions(result), ['update', 'skip']);
  assert.equal(result.medium.manual, true);
});

test('does nothing when only ids were added', () => {
  const result = plan(FILE, parsePost(withIds()), previous(source));
  assert.deepEqual(actions(result), ['skip', 'skip']);
  assert.equal(result.medium.manual, undefined);
});

test('updates Dev.to when a post is renamed', () => {
  const post = parsePost(withIds());
  const result = plan(FILE.replace('my-post', 'new-name'), post, { filePath: FILE, post });
  assert.equal(result.devto.action, 'update');
});

test('skips placeholders, unpublished posts and medium.skip', () => {
  for (const text of [
    source.replace('- python\ndev_to', '- TODO\ndev_to'),
    source.replace('"About it"', '"TODO"'),
    source.replace('title:', 'published: false\ntitle:'),
  ]) {
    assert.deepEqual(actions(plan(FILE, parsePost(text))), ['skip', 'skip']);
  }
  const skipped = setFrontMatterValue(source, 'medium', 'skip', 'true');
  assert.deepEqual(actions(plan(FILE, parsePost(skipped))), ['create', 'skip']);
});

test('rejects tags Dev.to would refuse', () => {
  assert.equal(devtoTagError({ dev_to: { tags: ['a', 'b', 'c', 'd'] } }), null);
  assert.match(devtoTagError({ dev_to: { tags: ['a', 'b', 'c', 'd', 'e'] } }), /at most 4/);
  assert.match(devtoTagError({ dev_to: { tags: ['github-pages'] } }), /github-pages/);
});

test('turns tables into lists for Medium', () => {
  const table = [
    '| Setting | Indoor | Outdoor | What it does |',
    '| ------- | ------ | :-----: | ------------ |',
    '| Alerts  | Off    | On\\*   | Beeps \\| buzzes. |',
    '| Tones   |        | On      |              |',
  ].join('\n');
  assert.equal(
    tablesToLists(`Before\n\n${table}\n\nAfter`),
    'Before\n\n- **Alerts** (Indoor: Off; Outdoor: On\\*): Beeps | buzzes.\n- **Tones** (Outdoor: On)\n\nAfter',
  );
  assert.equal(tablesToLists('| A | B |\n|---|---|\n| x | y |'), '- **x**: y');
});

test('leaves tables inside code blocks alone', () => {
  const code = '```md\n| A | B |\n|---|---|\n| x | y |\n```';
  assert.equal(tablesToLists(code), code);
});
