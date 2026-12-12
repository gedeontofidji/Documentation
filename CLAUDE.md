# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A personal knowledge base (notes, snippets, links) on Microsoft Power Platform (Dataverse, model-driven apps, Canvas apps, Power Automate, Power BI), XrmToolBox, SharePoint (SPFx, PnP Modern Search) and Microsoft 365. It is built on the Jekyll **Documentation Theme** (Tom Johnson's `documentation-theme-jekyll`), and is published with GitHub Pages as a project site under the `/Documentation` base path (repo `gedeontofidji/Documentation`, branch `main`). Most work is editing Markdown content, not theme code. Pages are written in English. Some notes on `index.md` are in French.

## Build / preview

There is no Gemfile, no CI workflow and no test suite. GitHub Pages builds the site on push. To preview locally, Ruby and Jekyll are needed (e.g. `gem install github-pages` or a Gemfile you add yourself):

```
jekyll serve            # serves on 127.0.0.1:4000 (host/port set in _config.yml)
```

PDF output (`pdf-mydoc.sh`, a Mac/Git Bash script) builds with `_config.yml,pdfconfigs/config_mydoc_pdf.yml` and then runs Prince (`prince --input-list=_site/pdfconfigs/prince-list.txt`). Only sidebar items with `output: pdf` appear in the PDF. `_site/` and `_pdf` are git-ignored.

## How content is wired together

- **Pages** live in `pages/mydoc/mydoc_<topic>.md`. Each has front matter with `title`, `keywords`, `summary`, `sidebar: mydoc_sidebar`, `permalink: mydoc_<topic>.html`, `toc: false`, and usually `folder: mydoc`. The site is flat: the permalink is the URL, whatever folder the file is in.
- **Navigation**: a new page shows up in the left nav only once an entry is added to `_data/sidebars/mydoc_sidebar.yml` (`title`, `url: /mydoc_<topic>.html`, `output: web` or `web, pdf`). `_data/topnav.yml` drives the top bar. `_includes/links.html` builds Markdown reference-style links from every sidebar URL, so `[mydoc_powerbi]` works as a link on any page that ends with `{% include links.html %}`.
- **Tabbed layout**: almost every page is a Bootstrap nav-tabs block: a `<ul id="profileTabs" class="nav nav-tabs">` with `<a class="noCrossRef" href="#id" data-toggle="tab">` items, followed by `<div class="tab-content">` and one `<div role="tabpanel" class="tab-pane" id="id" markdown="1">` per tab (the first is `active`). To add a section, add both the `<li>` and the matching `tab-pane` div. Keep `markdown="1"` so Markdown renders inside the HTML.
- **Includes** used in content:
  - `{% include image.html file="name.png" max-width="65%" %}`: images go in `images/` (flat).
  - `{% include note.html content="..." %}`
  - `{% include tip.html content="..." file="..." max-width="..." %}`: a customized tip that can also embed an image.
  Escape double quotes inside `content="..."` as `\"`.
- **Section headings** follow the emoji legend kept on `index.md` (Emoji tab): 📚 Documentation, 🪜 Steps, 🐞 Debugging, ⚙️ How to ..., ❗ Common issues, 💡 Tips. Short warnings or key rules are often written as inline code spans (`` `Never use clone a solution` ``).
- **External links** use raw HTML with `target="_blank" rel="noopener noreferrer"`, which is the convention across pages.
- **Internal links** are relative and have no leading slash (`mydoc_powerbi.html`, `images/x.png`), because no `baseurl` is set. The theme strips the leading `/` from sidebar URLs. The one exception is links to static files in `zip/` and `javascript/`, which are written as absolute `/Documentation/...` paths.
- `js/customscripts.js` saves the last opened tab in `localStorage` under the `<ul>` id. Every page uses `id="profileTabs"`, so tab ids that are shared between pages (e.g. `#general`) reopen across pages.
- **Downloadable files**: Power Platform solution zips go in `zip/`, sample code in `javascript/`, and PDFs in `pdf/`. Zips and scripts are linked with absolute `/Documentation/...` paths. The PDF in `mydoc_canvaapps.md` is linked with a relative path.
- Markdown is kramdown in GFM mode with Rouge highlighting. Liquid runs on every page, so code samples that contain `{{ }}` or `{% %}` must be wrapped in `{% raw %}...{% endraw %}`.

## Leftovers from the theme

`mydoc_generating_pdfs.md`, `_data/sidebars/other.yml`, `pdfconfigs/config_product*_pdf.yml` and the "Jekyll Help/Products" topnav dropdown come from the original theme and point at pages that do not exist here. Leave them alone unless asked.

## Encoding

Files are UTF-8 and contain emoji and accented French text. Windows PowerShell 5.1 reads UTF-8 files without a BOM as ANSI and shows mojibake. Use the Read/Edit tools, or pass `-Encoding utf8`, and never re-save files in another encoding.
