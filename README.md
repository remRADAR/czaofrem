# czaofrem

Official portfolio for CZA OF REM: an interactive comic-book issue built with plain
HTML, CSS, JavaScript and a small Node.js static server. There are no dependencies.

## Run

```bash
npm start
# CZA OF REM comic reader listening on port 3000
```

Set `PORT` to change the port. Open `http://localhost:3000/`.

## Layout

| Path | Purpose |
| --- | --- |
| `index.html` | Primary comic reader recovered from the "Portfolio build" archive. Eight pages (`#p1`–`#p8`), scroll-driven progress and page counter, `p6` site auto-scroll, inline CSS and inline JS. |
| `fonts.css` | Self-hosted fonts (Anton, Archivo Black, Bangers, Space Grotesk 400/500/700), extracted unchanged from the embedded `@font-face` data in the original `index.html`. |
| `images/` | WebP spread artwork `s1_before_the_signal.webp` … `s8_closing.webp` (1800 px wide) plus the other recovered images (`badge.png`, `card.jpg`, `case.jpg`, `cut.png`, `plate.jpg`). |
| `server.js` | Hardened static server: safe path resolution, directory-traversal guard, hidden-file guard, correct MIME types, `GET`/`HEAD`, 400/403/404/405 errors. |
| `legacy/split-screen/` | Unchanged files from the "HTMLs" archive: an earlier split-screen reader variant (`index 2.html` → `index-2.html`), `styles.css`, `app.js`, `app.config.ts`, `manus-routes.json`, and the original simple `server.js`. Kept as source history; it is not linked from the primary reader. |

## Known gaps in the recovered archives

- `original.html` (the original landscape comic edition) is **not present** in either
  archive, and neither is any separate landscape artwork set. It has not been invented.
- `legacy/split-screen/index-2.html` references `fonts.css` and portrait images such as
  `images/the-man-behind-the-signal.jpg` and `images/before-the-signal.webp` that are
  not in either archive. It does not fully work as recovered.
- `fonts.css` at the project root was created by moving the six embedded `@font-face`
  rules out of `index.html`; the font data is unchanged.
