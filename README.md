# sk8labs

an open studio where playtime is never over — [sk8.studio](https://sk8.studio)

The cover of **sk8 studio**, and the fourth repo of the atelier project. Anyone curious about the studio lands here first: a short home page opening on two door plaques, *tourist* (the crate: collections, then an application to join) and *purist* (the gallery, keyword `welcome`), and one nav on every page: **play** (two games), **radio** (purists' on-air playlists) and **crate**, closed by an Instagram icon (@sk8.labs, drawn inline in each page's `.top`, new tab). It still holds the maker's older archive and experiments, unlinked from the home page.

> **State.** The cut-down home page, the crate (`collections/`) and the application form are committed on branch `development` but **not deployed**.

| Host | Repo | What it is |
|---|---|---|
| `sk8.studio` | **`sk8labs`** (this repo) | Public base site — the cover, archive, experiments |
| `gallery.sk8.studio` | `gallery_client` | Tourist UI — published zines, newsletters, blogs, behind a keyword |
| `atelier.sk8.studio` | `studio_client` | Purist UI — the protected studio |
| `api.sk8.studio` | `atelier` (`atelier_archive`) | JSON API — the only thing touching the database |

At runtime this repo touches only the API's unauthenticated `/public/*` routes (collections, applications), with no credentials and no auth. Cross-repo context lives in the workspace root's `CLAUDE.md` and `architecture.md`.

## who am "i"

a human mastering the art of war, war between my egos. "the tourist" vs "the purist". all creations are the result of a battle...you decide the winner...I am too biased to pick.

The tourist/purist split, the rock-paper-scissors-fire-water elements that name the API's signatures, the *terrasse*, and the bushsk8r character on the gallery's house cover all started here.

---

## Running it

A static site: hand-written HTML, CSS and vanilla ES modules. **No `package.json`, no build step, no dependencies, no tests.**

```bash
npx serve . -l 5500   # 5500 is in atelier/.env CORS_ORIGIN and studio_client NEXT_PUBLIC_SK8_URL; serve.json handles /collections/<slug>
```

Any static server works (`npx` itself wants Node; `.nvmrc` pins 24.22.1, as in the other three repos). Opening `index.html` from disk doesn't: the pages load `type="module"` scripts, which browsers refuse over `file://`.

**Hosting: Netlify** (inferred — `netlify/edge-functions/` sits at Netlify's default path, and there's no `netlify.toml`, so publish directory and function path are Netlify's defaults; presumably `main` auto-deploys). Most of the history is edits made through the GitHub web UI. Netlify publishes the whole repo, so `_redirects` answers 404 for the repo's own files (`README.md`, `DESIGN.md`, `todo list.md`, dotfiles, `netlify/`, the config files): add any new non-site file there.

**Media lives on Arweave.** Every image, audio and video file is `https://arweave.net/<tx id>`, hard-coded in the page scripts (the one exception: a board's uploaded source pictures, streamed by the API). Nothing is served from the repo except the React bundle in `archive/recording/`.

---

## Structure

```
sk8labs/
├── index.html                         # home: the cover (hand-written HTML)
├── cover.css                          # brand-guide palette, @font-face, the nav; also the crate, the radio and the application form
├── entrance.css · entrance.js · entrance-boot.js # home: the two doors, then the long road in to the studio (radio tower)
├── cover.js                           # the small endless ride on 404.html and collections/view.html
├── fonts/                             # self-hosted woff2 (Patrick Hand, Rubik Bubbles, Silkscreen) + OFL-*.txt
├── img/                               # bushsk8r-logo.v2.png, favicon-32.png, apple-touch-icon.png
├── api.js                             # fetch wrapper for the public API (base URL by hostname), postJSON
├── collections/                       # the crate: index.html + collections.js (list), view.html + view.js
│                                      #   (one board, root-absolute paths), apply.js (application form)
├── _redirects · serve.json            # /collections/:slug -> view.html (Netlify, local `serve`)
├── _headers                           # Netlify: CSP, HSTS, Permissions-Policy; a year's cache on fonts/ and img/
├── sitemap.xml · robots.txt · llms.txt # home + its links; Allow /, sitemap, a comment naming llms.txt; a plain-words guide for models (cover only, no API)
├── index.css                          # the old pages' styles — archive/, play/, terrasse/ (not the home page)
├── script.js                          # header()/footer() — footer mounts the gallery/footer rps game (terrasse/)
├── helper.js                          # DOM builders (createElement, createBtn, createLink, createMedia,
│                                      #   createContainer, createButtonContainer, createLinkContainer,
│                                      #   addToTag) + addChosen/setChosen selector state
├── styles.css                         # compiled Tailwind v3.4.1 — used by forest/ and archive/loop/
├── terrasse/                          # a 2024 prototype shelf (placeholder); unlinked
├── gallery/                           # the tourist's destination — a 2024 prototype, NOT gallery_client
│   ├── about/ · past/ · present/      # bio cards · archive by work · "present curiosities" blog
│   ├── footer/                        # rock-paper-scissors-fire-water (class-based); also a standalone page
│   ├── jukebox.js                     # track selector + Arweave media player
│   └── helper.js · script.js          # forked copies of the root files
├── radio/                             # index.html + radio.js: on-air channels on a dial (GET /public/radio); the channel markup + its cover.css rules are hand-copied in the studio's RadioPreview (change both)
├── play/                              # the play page: index.html + play.css, bookmarks.js (the #hash picks a game),
│                                      #   forest.js (bushsk8r, the forest), elements.js (rps with a score)
├── archive/                           # the crate: works by year
│   ├── crate.js                       # 2013–2025 data (title, craft, description, source, artifacts, type)
│   ├── loop/                          # "human in the loop" player (2020)
│   └── recording/                     # prebuilt React bundle (Vite) of the audio player
├── forest/                            # "sounds of the deerverse" — may field/wind recordings
├── bakery/                            # "the baked chronicles" zine
│   ├── vol_0/                         # proof of concept — issues 1–5 (complete)
│   └── vol_1/                         # sweat the technique — the croissant (issues not written)
└── netlify/edge-functions/            # collection-meta.js (link previews, below)
```

---

## Pages

| Path | What's there |
|---|---|
| `/` | The cover: **the long road in** (`entrance.js`; a canvas ride *compost → analyse → edit → open source*, saved in `localStorage` `sk8-entrance`, *skip to the end* jumps to the arrival; its frame loop rests once the rider has stopped and nothing on screen moves by itself — `draw()` sets `lively` when it paints anything timed by the clock, so a new moving thing must set it too) ending at the **sk8 studio** building, under the page's two doors (shown from first paint, above the ride) — *tourist* → `collections/`, *purist* → `https://gallery.sk8.studio` (new tab; "the keyword is **welcome**", `aria-describedby="purist-key"`). A **radio tower** stands on the roof (`drawTower`): while `GET /public/radio` lists a channel it sends out waves, and once the studio is in view the nav's *radio* link gets a small ember lamp that blinks, then stays lit (`.onAir`; still under reduced motion; ", on air" for screen readers). On desktop the world leaves 8px of sky above the roof, so the mast is small. Nothing links to the atelier or the API. |
| `/collections/` · `/collections/<title-slug>` | **The crate.** Every public collection, newest first (`GET /public/collections`; the page doesn't say so: its lead line says what stays in the studio shows as a name only), as square record sleeves dyed from each board's id (`dyeOf` in `slugs.js`) in one sideways-scrolling row, with an empty *your board here* sleeve last; above the row a sentence — *show me boards about [tag] and …* — keeps only boards carrying every picked tag (the list's `tags`: a board's visible artifacts' tags), kept in the address as `?about=…` so a view can be shared; then one board per page (`/public/collections/:id`): its sleeve and the arrangement (liner notes) on the left, the items as a tracklist (A1…, B1…; labelled read / made / thought) on the right; notes, artifacts and external sources as the API shows them (with an uploaded source's picture, `note.image` / `source.image`, when the API sends one: a `/public/collections/…` path on the API, hence `api.sk8.studio` in `img-src`), anything withheld a dashed placeholder; under a board, *next board: <title>* (the crate's order, round to the first; only when there is another) and *make things too? become a purist*; a private or unknown slug shows a dashed *not here* sleeve and the small ride. Board URLs are title slugs from `collections/slugs.js` (`slugify`, `assignSlugs` with `-2`/`-3` for repeat titles in list order, `findBoard` slug-or-uuid); an old uuid URL is rewritten to its slug with `replaceState`. API strings only through `textContent`. The list page ends in **become a purist** — name, email, what you make, optional https link, hidden honeypot `company` — posting to `POST /public/applications`; a failure keeps the answers and says why |
| `/terrasse/` | "your terrasse — where to from here?": **shelf** ("a space to store your zines" → prints *soon come*) and **play** ("a sandbox" → prints *click the boxes*, pointing at the footer game). `shelf.js` and `play.js` are empty files |
| `/gallery/` | "welcome to the gallery — aka the artifact archive, aka the prototype graveyard", marked `[this is a prototype]`. Nav: **about** (programmer / baking enthusiast / recorder of sounds, linking GitHub, the bakery and a `#` jukebox), **past works** (idea factory 2017, human in the loop 2020, echo chamber 2021, playin with poly 2021 — each opens its Arweave media), **currently** (experiments: minesweeper, hypermedia zine · recordings jukebox · a Spotify playlist embed) |
| `/gallery/footer/` | The rps game as its own page, with a marquee header |
| `/radio/` | **The radio** (`radio.js`): every on-air channel (up to five per purist) from `GET /public/radio`, one at a time on a **dial** (◀ ▶ and the arrow keys, every station's name in a list under it; shown only with two or more; `#<channelId>` remembers the station): a blush card: name, who curated it, description, beside (from 700px) a **links** table rebuilt from the API's first table — links only, one cell each, named by their own words, a bare URL by its row's plain cell, else its site; no track count; new tab — and under both the picked arrangement with its acts (headed "act 1: intro" … "act 4: resolution"; its tables fully ruled). API strings via `textContent`, the rendered markdown via `markdownBody`. Indexed, in the sitemap |
| `/play/` | **Two games behind two tickets** (cover look; `bookmarks.js` shows one section per `#forest` / `#elements` and takes the page heading off screen while a game is open, and with scripts off both are simply on the page). **bushsk8r**: the home ride grown toward `../bushsk8r game design document.md`, see below. **rock paper scissors**: five elements, one player against the weighted agent or two taking turns, a score per mode in `localStorage` `sk8-play-elements-score` |
| `/archive/` | Year selector over `crate.js` (2013–2025); a year lists its works (craft), and a chosen work plays its Arweave media or reads "private collection" when there's no `source` |
| `/archive/loop/` · `/archive/recording/` | The "human in the loop" tracks — a vanilla player and a React build of the same material ([audio_player source](https://github.com/justinmsaga/audio_player)) |
| `/forest/` | Seven may field/wind recordings with a track selector |
| `/bakery/` | "the baked chronicles — a study of data sonification": an audio protocol for documenting recipes. Vol 0 (cookies, banana bread, cake, ube, retrospective) · vol 1 (the croissant, in progress) · vol 2 (the cronut, not started) |

**The home page links none of the older pages** (its nav links only the new pages `/play/`, `/radio/` and `/collections/`, plus Instagram off-site). `/gallery/`, `/terrasse/`, `/archive/`, `/forest/`, `/archive/loop/` and `/archive/recording/` are reachable by URL only, kept at their paths; root `index.css`/`script.js`/`helper.js` stay because they import them. `/bakery/` is linked from gallery/about.

The home page ends on one quiet line, *contact:* `hello@sk8.studio` (`mailto:`, `.siteFoot` in `entrance.css`); `llms.txt` lists it as `Contact:`. A `mailto:` needs no CSP change (`form-action` governs forms only).

### The rps game

Five elements: 🌊 > 🔥, 🔥 > [🪨🧻✂️], [🪨🧻✂️] > 🌊, and 🪨 > ✂️ > 🧻 > 🪨. The agent is weighted — fire 33%, rock/paper/scissors 11% each, water 34%. It exists twice: `gallery/footer/` (class-based, emoji elements; the one every old footer mounts), `play/elements.js` (the play page: hand-written markup, a rules table with the reason for each win, the score).

These are the elements the atelier API's signatures are named after: paper writes, rock reads, water updates, fire deletes, scissors replaces.

### bushsk8r, the forest (`play/forest.js`)

The home ride plus a few things from the updated game design document. **Its own save** (`localStorage` `sk8-play-forest`), apart from the cover's; `cover.js` is untouched, and the sprite frames + `drawSprite` are a **hand copy** of it (change both).

- **Endless.** 900px ridden is a day, and night runs straight into the next sunrise. Nothing ends: no board wear and no lives (the document's life loop is **left out on purpose**).
- **Two marks.** Dandelions (riding marks) lose their head on day two and go on day three. Bush (a bit of the afro fallen in flow, from the second day on) stays; at 30 the oldest makes room.
- **Hair.** Always the afro (or none, by chip). The document's afro → locks is **left out on purpose**.
- **Animals.** Flow brings company (`company()`): a deer follows just behind the board by day, a coyote by night. It drops back when the flow goes or the light changes hands. Nothing is hostile; the document's bear and its end of the day are **left out on purpose**.
- **No words on the page.** The canvas shows no *kick / push / coast* words, and one help line sits under it (*click the path to kick, or tab to it and press space. keep a steady beat.*; *tap the path to kick* on touch), also the rink button's `aria-describedby`. The clock readout leaves after four circuits (it stays for screen readers). The only other copy is the lead under the title: *sk8 through the day, find a flow to find friends*. The game design document's *words fall away* arc is not built.
- **Board.** The rider picks it (sk8board, banana, loaf) from chips under the canvas; hair (*afro* / *not yet*) and *start a new forest* sit under *more*. **Not built:** board wear and lives, the bear and hostile encounters, hair locking, lean/carving and terrain zones, sound, stencils on the bridge, marked sections getting easier.

---

## Conventions

- **New pages are hand-written HTML** (the home page, the crate): the page reads without JS and its copy is edited in place. JS only for the ride, API fetches and forms. **Never put API strings into `innerHTML`** (to pick apart API HTML, parse it with `DOMParser`, which loads and runs nothing) — `textContent`. Brand-guide palette and lettering (`D:\brand\`), not the studio's `DESIGN.md`. Fonts are self-hosted; the site calls no third party for them. **Files in `fonts/` and `img/` are cached for a year (`_headers`): a changed file gets a new name** (`bushsk8r-logo.v2.png`), never an edit in place.
- **DOM from JS** (the older pages). They ship a near-empty `<header>/<nav>/<main>/<footer>` and a module that fills them through `helper.js`. `addToTag(tag, children, clear)` is the one render call; `clear` wipes the tag first. Selector state is a copy of the data with a `chosen` flag (`addChosen`/`setChosen`), re-rendered whole on every click.
- **External links open in a new tab.** `createLink` (in every `helper.js` copy) sets `target="_blank" rel="noopener noreferrer"` when the href's origin differs from the page's; hand-written anchors to other sites carry the two attributes themselves.
- **Lowercase voice**, emoji as punctuation, no framework. `forest/` and `archive/loop/` are the older pages: Tailwind utility classes against the compiled `styles.css`.
- **Two copies of the helpers.** `gallery/helper.js` and `gallery/script.js` have drifted from the root ones. Edit the one the page imports.
- **Moving between pages:** `cover.css` turns on the browser's own page-to-page view transition (off under reduced motion; a browser without it just opens the page). A sleeve picked in the crate travels to the board page: `carry()` in `collections.js` names it and leaves its words in `sessionStorage` `sk8-sleeve`; `catchSleeve()` in `view.js` dresses the board page's sleeve before first paint, which is why that script tag has `blocking="render"`. Sleeves carry a `view-transition-name` only while they reshuffle (`.shuffling`) or travel (`.going`).
- **Loading and staying put:** `.loading` on `#shelf` (in the HTML, cleared by `collections.js`) holds the bin's room so the form below doesn't jump; `fitSide()` in `view.js` sticks a board's side column under the top bar only while all of it fits; below 700px `scroll-padding-bottom` keeps a tabbed-to thing clear of the bottom bar. `#ready` in `view.html` announces a fetched board in one line; never put `aria-live` on the tracklist.
- **Focus ring:** ink; cream inside an open arrangement; drawn inside the links in the radio's links table, which clips.
- **Hand copies — change both:** `radio/index.html` channel + `cover.css` ↔ the studio's `RadioPreview` + `radioPreview.css`; `entrance.js` (`DEER`/`COYOTE`) ↔ `play/forest.js`; `play/forest.js` ↔ `cover.js` (the sprite); the small `.ride` markup in `collections/view.html` and `404.html`; the nav in each page's `.top`. `GLYPH` holds only the letters in use.
- **Design and plan:** `DESIGN.md` (+ `.impeccable/design.json`) here covers the cover pages only, not the root `DESIGN.md`; the brand guide (`D:\brand\`) wins over the repo's old look. The home page's purist door prints the keyword `welcome`, so production `GALLERY_KEYWORD` must be `welcome`; it never links the atelier or the API.
- **Crawlers:** `sitemap.xml` = home + its own-site links; `robots.txt` names no path; `llms.txt` covers the cover only, never an API route, the studio or the studio pass.
- **Local dev:** `http://localhost:5500` goes in `atelier/.env` `CORS_ORIGIN`, and `NEXT_PUBLIC_SK8_URL=http://localhost:5500` in `studio_client/.env.local`.

---

## Direction

The route is cover -> *tourist* -> the crate -> **become a purist**. Built; what remains is deploy: production `CORS_ORIGIN` listing `https://sk8.studio`, Netlify picking up `_redirects`, production `GALLERY_KEYWORD`, and real public collections made in the studio. Purists read applications in the studio at `/studio/tourists/applications`. Old pages stay.

---

## Known issues

| Where | Problem | Fix direction |
|---|---|---|
| the crate | Empty until a purist makes a collection public; not yet seen on a real phone, with a visible image/audio/video artifact, or deployed | Content in the studio; deploy |
| home → purist | The plaque prints the keyword `welcome`, true only if production `GALLERY_KEYWORD` is `welcome` | Set it in production; change copy and env together |
| `forest/index.html` | `<audio src="may_field_1.wav">` names a file that isn't in the repo (404 on load) | Start with an empty `src` |
| `terrasse/` | Shelf is "soon come"; play prints a hint instead of linking `/play/`; `shelf.js`/`play.js` are empty; nothing links here any more | Decide whether to keep it |
| `bakery/vol_1/` | Five empty `<a>` issue links; vol 0's "the jukebox" section is an empty heading | Write the issues |
| `gallery/present/` | Recordings with an empty `source` load `https://arweave.net/`; the page says "*updated Nov 5" | Hide sourceless tracks |
| `gallery/about/` | The jukebox link is `#` | Link `/forest/` |
| `gallery/footer/game.js` | Player two is constructed with the name `"p1"` | Cosmetic |
| helpers | Two copies of `helper.js` and of `script.js`, three rps implementations, two copies of the bushsk8r sprite (`cover.js`, `play/forest.js`) | Consolidate once the site's shape settles |
| `/play/` | Not seen on a real phone | Play it |

---

all creations: [CC0 vibes](https://creativecommons.org/public-domain/cc0/) — please feel free to add/remix/make fun of these.

## Link previews

Shared `/collections/<slug>` links get their own card through `netlify/edge-functions/collection-meta.js`. It rewrites the `<!--meta-->` block in `collections/view.html` and, at `<!--board-->`, puts the board it read into a JSON data block (`#boardData`) that `view.js` renders from, so the API isn't asked for the board twice; the list is still read afterwards for *next board* (*try again*, and any page without the block, reads the API); keep those markers. Such a page is kept 60 s at the edge, is asked for afresh by browsers and carries no `etag`; every fallback keeps view.html's own headers. The board list is kept 60 s in memory (failures 5 s), so a new or renamed board can take a minute to be found. `npx serve` skips edge functions; use `npx netlify dev`.
