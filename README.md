# teo-site-assets

Shared CSS and scripts for the TEO Books & Coffee site on Tilda (project 55467503).
They used to sit inline in the Tilda project head code, which was close to Tilda's 64 KB limit.
Now the head code only links to these two files through jsDelivr.

| File | What it is |
|---|---|
| `css/teo.css` | All site CSS (the former "TEO styles" block), same rules, same order |
| `js/teo.js` | The site-wide scripts, unchanged, in the same order, each with its note |
| `modules/header-menu.js`, `footer.js`, `popups.js`, `common.js` | The four shared page modules ("TEO header & menu", "TEO footer", "TEO popups", "TEO common") that used to be pasted as 16 identical T131 blocks, one per page. Each Tilda block now holds one `<script src>` line at the same place, see `tilda-module-blocks.html` |
| `css/fonts.css` | The site typefaces (@font-face, files on the Tilda CDN). Not linked anywhere: tried as the custom CSS file in Tilda font settings (2026-12-03), but the Tilda editor ignores it. The live site gets the fonts from the TEO fonts block on the header page |
| `tilda-head-code.html` | The exact code that goes into Tilda: Site Settings → More → HTML code for the HEAD |

## How to change a module

1. Edit `modules/<name>.js`, commit, make a new tag.
2. In Tilda, on every page that has that module block, change the version in its `<script src>` line (Claude can do this for all pages at once).

## How to change something

1. Edit `css/teo.css` or `js/teo.js`, commit to `main`.
2. Create a new tag, e.g. `v1.0.1` (Releases → Draft a new release, or `git tag v1.0.1 && git push --tags`).
3. In Tilda head code, change the version in both links (`@v1.0.0` → `@v1.0.1`), save, republish all pages.

Tagged files are cached by jsDelivr and browsers for a long time, so a change only goes live with a new tag.
The `.min.css` / `.min.js` names are minified copies that jsDelivr makes on the fly; the repo keeps the readable files.

## Как поменять (RU)

Правим файл здесь → новый тег (v1.0.1 и т. д.) → в Tilda в коде HEAD меняем версию в двух ссылках → публикуем все страницы.
Пока версия в ссылках старая, сайт показывает старые файлы.
