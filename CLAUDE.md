# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A personal knowledge base (notes, snippets, links) on Power Platform (Dataverse, model-driven apps, Canvas apps, Power Automate, Power BI), XrmToolBox, SharePoint (SPFx, PnP Modern Search) and Microsoft 365. It is a Jekyll site with a custom light theme: top navigation with dropdowns, no Bootstrap and no jQuery. It is published with GitHub Pages as a project site under `/Documentation` (repo `gedeontofidji/Documentation`). Everything on the site is in English, except the personal notes in `pages/notes.md`.

## Working rules

- Do not run git commands that change the repo (branch, commit, push, reset…). Give the commands to the user.
- Pages stay in English. Don't add site features (TOC, breadcrumbs, extra sections) that weren't asked for.

## Build / preview

There is no Gemfile, CI or test suite. GitHub Pages builds the site (Jekyll 3 via the `github-pages` gem, with `jekyll-redirect-from`). Ruby is not installed on the user's machine, so the site is checked by publishing a branch in *Settings › Pages*. With Ruby: `gem install github-pages` then `jekyll serve` (127.0.0.1:4000).

## How it fits together

- **Pages** live flat in `pages/*.md`. Front matter: `title`, `keywords`, optional `summary`, `permalink: <name>.html` (the URL; always root level), `group: <id>` (left navigation) and optional `reading_topic` ("Further reading" box). Old `mydoc_*.html` URLs are kept with `redirect_from`.
- **`_data/navigation.yml`** drives three things:
  - `menu`: the top bar (`_includes/header.html`). An item with `columns` becomes the Power Platform mega menu, an item with `links` a dropdown, an item with only `url` a plain link.
  - The same `menu` feeds the topic tiles on the home page (`_layouts/home.html`).
  - `groups`: the left column of each page (`_layouts/page.html`). It lists the group's pages, and `js/site.js` adds the current page's `##` sections under it. Previous/next links follow the group order.
- **Section anchors**: every `##` heading has an explicit id, `## Power BI {#power-bi}`. The menu links point at these ids (`power-bi.html#dataverse-connection`), so renaming one means updating `navigation.yml`. Only `##` headings show in the left column.
- **Reading list**: articles live in `_data/reading-list.yml` (`title`, `url`, optional `date`, `source`, `topics: [...]`, optional `note`). `reading-list.md` sets the order of the topic groups, and every topic used must be listed there. `_includes/further-reading.html` shows a topic's articles on pages with a matching `reading_topic`. Newsletter or blog articles go here; official docs stay on the pages.
- **Search**: `search.json` indexes the full text of every page plus the reading list. `js/site.js` searches it client-side (header search button, `/` shortcut, home page field). Pages with `search: exclude` are skipped.
- **Includes for content**, each kept on one line so they also work inside lists:
  - `{% include image.html file="x.png" max-width="60%" %}` (images in `images/`)
  - `{% include note.html content="..." %}`
  - `{% include tip.html content="..." file="..." max-width="..." %}`
  - `{% include warning.html content="..." %}`
  Escape quotes inside `content` as `\"`. Markdown (backticks, *italics*) works inside.
- **Links**: external links use raw HTML with `target="_blank" rel="noopener noreferrer"`. Internal links are relative (`model-driven-javascript.html#dynamic-ribbon-button`). In layouts, use `| relative_url`. Static downloads in `zip/` and `javascript/` are linked as `/Documentation/...`.
- **Code blocks** must name a language (`csharp`, `javascript`, `powershell`, `xml`, or `text` for Power Fx, DAX, M and OData, which Rouge does not know). `js/site.js` adds the label and the Copy button. Liquid runs on every page, so a sample containing `{{` or `{%` must be wrapped in `{% raw %}`.
- **Styling**: `css/site.css` (CSS variables at the top), `css/syntax.css` (Rouge colors for the dark code blocks). Fonts: Inter, Space Grotesk, JetBrains Mono from Google Fonts.

## Encoding

Files are UTF-8 with emoji and some French text. Windows PowerShell 5.1 reads UTF-8 without a BOM as ANSI and garbles it. Use the Read/Edit tools or `-Encoding utf8`.
