# Publishing a new story — bot authoring guide

The site is built with Eleventy. To publish a story, add **two files** and push.
No homepage, template, or listing edits are needed: the carousel (newest 5),
the story shelf, and the author's page update automatically.

## 1. Add the story text: `content/stories/<slug>.md`

`<slug>` is a short lowercase name with hyphens only, e.g. `the-dragon-of-elm-street`.

```markdown
---
title: "Example Title"
authorId: milo-comet
date: 2026-12-18
ages: "Ages 5–7"
ageGroup: "5-7"
minutes: 5
blurb: "One or two sentences shown on cards and in the carousel."
alt: "Short description of the story image."
image: "/images/<slug>.webp"
---

First paragraph of the story.

Second paragraph of the story.
```

Front-matter rules:

- `authorId` must match an existing author in `src/_data/authors.json`
  (today: `luna-moonwhistle`, `pip-bramblewood`, `professor-thistledown`, `milo-comet`).
- `date` is the publication date in ISO format (`YYYY-MM-DD`). The newest
  stories appear first in the carousel (newest 5) and the story shelf.
- `ageGroup` is one of `3-5`, `5-7`, `6-8`, `9-10` and must match `ages`
  (the age filter on the homepage uses it).
- `minutes` is the approx. reading time shown on cards.
- Keep the front matter exactly in this shape — a malformed file breaks the
  build, and the site will not update until it is fixed.

## 2. Add the story image: `images/<slug>.webp`

- Same `<slug>` as the Markdown file, WebP format, e.g. `images/the-dragon-of-elm-street.webp`.
- The `image:` field points at it: `"/images/<slug>.webp"`.

## 3. Push and check

1. Commit both files and push (to the publishing branch, `main`; during the
   migration, `refactor`).
2. GitHub Actions builds the site and deploys it to GitHub Pages
   (usually a minute or two — watch the run under the repo's **Actions** tab).
3. Open the deployed story page:
   `https://tayivan80.github.io/fairy_tales_short-stories/stories/<slug>/`
   and check the image, title, and text render correctly.

If the Actions run fails, read its log first — the usual cause is a
front-matter typo (bad `authorId`, wrong date format, or a missing image file).

## Removing a story

Delete its `content/stories/<slug>.md` and `images/<slug>.webp` files and
push. The story page, carousel/shelf entries, and author-page card disappear
on the next deploy.
