// Link previews for one board: /collections/<title-slug> (or an old /<uuid>).
// Preview fetchers never run view.js, so this rewrites the <!--meta--> block
// of view.html with the board's own title and description, and puts what it
// read at <!--board--> so view.js needn't read it again.
// Plan: sk8labs-link-previews-plan.md (root). It can never break the page:
// any failure returns view.html as it is.

import { findBoard } from "../../collections/slugs.js";

const SITE = "https://sk8.studio";
const IMAGE = `${SITE}/img/og-bushsk8r.v1.png`;
const IMAGE_ALT =
  "bushsk8r, a hand-drawn stick figure with a puffy afro, waving from above a skateboard";
const GENERIC =
  "one board from the crate: things that were gathered, thought about and put in order, with a note on why.";
const META_BLOCK = /<!--meta-->[\s\S]*?<!--\/meta-->/;
const BOARD_MARK = "<!--board-->";

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
}

function summary(text) {
  const flat = String(text ?? "").replace(/\s+/g, " ").trim();
  if (flat.length <= 160) return flat;
  const cut = flat.slice(0, 160);
  const space = cut.lastIndexOf(" ");
  return `${(space > 100 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

function httpsOnly(url) {
  try {
    return new URL(url).protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

function metaBlock(slug, collection, arrangement) {
  const title = summary(collection.title) || "a board";
  const description =
    summary(collection.description) || summary(arrangement?.text) || GENERIC;
  const url = `${SITE}/collections/${slug}`;
  const image = httpsOnly(IMAGE);
  const e = escapeHtml;
  return [
    "<!--meta-->",
    `<title>${e(title)} — the crate — sk8 studio</title>`,
    `<meta name="description" content="${e(description)}" />`,
    `<link rel="canonical" href="${e(url)}" />`,
    `<meta property="og:title" content="${e(title)}" />`,
    `<meta property="og:description" content="${e(description)}" />`,
    `<meta property="og:url" content="${e(url)}" />`,
    `<meta property="og:site_name" content="sk8 studio" />`,
    `<meta property="og:type" content="article" />`,
    ...(image
      ? [
          `<meta property="og:image" content="${e(image)}" />`,
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
          `<meta property="og:image:alt" content="${e(IMAGE_ALT)}" />`,
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    "<!--/meta-->",
  ].join("\n    ");
}

// the board for view.js, as a data block (not a script the CSP would refuse).
// < > & and the two line separators are escaped, so nothing inside can end it.
function boardBlock(slug, { collection, arrangement, items }) {
  const json = JSON.stringify({ slug, collection, arrangement, items }).replace(
    /[<>&\u2028\u2029]/g,
    (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`,
  );
  return `<script type="application/json" id="boardData">${json}</script>`;
}

// The board list is kept for a minute in this instance's memory and requests
// arriving together share one fetch: every /collections/<anything> needs it, and
// a stranger looping made-up slugs would otherwise spend the API's read
// allowance. A failure is kept only 5 seconds.
const LIST_MS = 60_000;
const LIST_FAILED_MS = 5_000;
let list = null; // { expires, answer: Promise<{ status, collections? }> }

function boardList(get) {
  if (list && Date.now() < list.expires) return list.answer;
  const entry = { expires: Infinity }; // in flight
  entry.answer = (async () => {
    try {
      const res = await get("/public/collections");
      if (!res.ok) return { status: res.status };
      const { collections } = await res.json();
      return { status: 200, collections: Array.isArray(collections) ? collections : [] };
    } catch {
      return { status: 0 };
    }
  })().then((answer) => {
    entry.expires = Date.now() + (answer.status === 200 ? LIST_MS : LIST_FAILED_MS);
    return answer;
  });
  list = entry;
  return entry.answer;
}

async function fetchBoard(segment) {
  const base = (Netlify.env.get("ATELIER_API_URL") || "https://api.sk8.studio").replace(/\/+$/, "");
  const get = (path) =>
    fetch(`${base}${path}`, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(2000),
    });
  try {
    // the API reads by id only: find the slug (or uuid) in the list first
    const listed = await boardList(get);
    if (listed.status !== 200) return { status: listed.status };
    const found = findBoard(listed.collections, segment);
    if (!found) return { status: 404 };
    const res = await get(`/public/collections/${found.board.id}`);
    if (res.status === 404) return { status: 404 };
    if (!res.ok) return { status: res.status };
    return { status: 200, data: await res.json(), slug: found.slug };
  } catch {
    return { status: 0 };
  }
}

// The generic page (view.html) with another status; never cached at the edge.
function withStatus(page, html, status) {
  const headers = new Headers(page.headers);
  headers.delete("content-length");
  headers.set("cache-control", "no-store");
  return new Response(html, { status, headers });
}

export default async (request, context) => {
  let segment = new URL(request.url).pathname.split("/")[2] ?? "";
  try {
    segment = decodeURIComponent(segment);
  } catch {}
  const [board, page] = await Promise.all([
    segment ? fetchBoard(segment) : Promise.resolve({ status: 404 }),
    context.next(),
  ]);

  if (!page.ok) return page;
  if (board.status === 404) return withStatus(page, await page.text(), 404);
  if (board.status !== 200 || !board.data?.collection) return page;

  const html = await page.text();
  const headers = new Headers(page.headers);
  headers.delete("content-length");
  // each on its own: one failing, or its marker missing, leaves the other
  let out = html;
  try {
    out = out.replace(META_BLOCK, () =>
      metaBlock(board.slug, board.data.collection, board.data.arrangement),
    );
  } catch {}
  try {
    out = out.replace(BOARD_MARK, () => boardBlock(board.slug, board.data));
  } catch {}
  if (out !== html) {
    // the page now holds the board, so one made private mustn't outlive the
    // API's own minute: browsers always ask again, the edge keeps it 60 s.
    // every fallback stays live.
    headers.set("cache-control", "public, max-age=0, must-revalidate, s-maxage=60");
    // these are view.html's: a 304 on them would replay an old board
    headers.delete("etag");
    headers.delete("last-modified");
  }
  return new Response(out, { status: 200, headers });
};

export const config = {
  path: "/collections/*",
  excludedPath: ["/collections/", "/collections/*.js", "/collections/*.html", "/collections/*.css"],
  cache: "manual",
};
