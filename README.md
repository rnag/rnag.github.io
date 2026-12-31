# `rnag.github.io`

Source code for my personal website. View it at https://ritviknag.com/.

## Local Testing

First, install `jekyll` and `ruby` if you haven't already done so.

Next, set up an alias command (Bash):

```bash
alias jb='bundle exec jekyll serve -low'
```

Or, add it to `~/.zshenv` (if using `zsh`):

```console
$ echo "alias jb='bundle exec jekyll serve -low'" >> ~/.zshenv
$ source ~/.zshenv
```

Then, run `jekyll s` to serve the web content in a local browser:

```console
$ jb
```

## Publishing tech tips to Dev.to and Medium

Pushing to `main` publishes new and edited posts in `_posts/tech-tips/`
(see `.github/workflows/publish.yaml`).

| Case | Dev.to | Medium |
|---|---|---|
| New post | published | created as a **draft**; tables become lists |
| Edited post | updated in place | not updated (the API can't); edit by hand |
| `TODO` excerpt or tags, or `published: false` | skipped | skipped |
| `medium.skip: true` | no effect | skipped |

The new ids are committed back to the post's front matter, so run `git pull`
after publishing. `tags:` are used for Medium (it keeps the first 3) and
`dev_to.tags` for Dev.to (at most 4, letters and digits only).

To preview locally without posting:

```console
$ npm ci --prefix .github/scripts
$ node .github/scripts/publish.mjs --all --dry-run --out /tmp/preview
```
