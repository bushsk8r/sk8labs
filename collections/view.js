// one board: the arrangement (why these, in this order), then each item.
// every string from the API goes in through textContent, except the html the
// API renders from markdown (markdownBody); urls only if https.
// on Netlify the board usually arrives with the page (collection-meta.js).
import {
  API,
  getJSON,
  el,
  markdownBody,
  httpsUrl,
  externalLink,
  curatorName,
  plainDate,
  things,
} from "/api.js";
import { findBoard, assignSlugs, dyeOf } from "/collections/slugs.js";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ACTS = ["intro", "complication", "confrontation", "resolution"];

const $ = (id) => document.getElementById(id);
const status = $("status");

// /collections/<slug> or /collections/<uuid> via a rewrite, or
// /collections/view.html?id=<slug or uuid>
function boardKey() {
  const fromQuery = new URLSearchParams(location.search).get("id");
  const last = location.pathname.split("/").filter(Boolean).pop() ?? "";
  let fromPath = last;
  try {
    fromPath = decodeURIComponent(last);
  } catch {}
  if (fromQuery) return fromQuery;
  return fromPath && fromPath !== "view.html" ? fromPath : null;
}

function say(text, retry) {
  status.hidden = false;
  status.replaceChildren(text);
  if (retry) {
    status.append(" ");
    const btn = el("button", "textBtn", "try again");
    btn.type = "button";
    btn.addEventListener("click", load);
    status.append(btn);
  }
}

// a sleeve picked in the crate travels here (collections.js carry): dress this
// page's sleeve the same before the first paint, so it lands as itself. the
// script tag's blocking="render" is what makes this run in time.
function catchSleeve() {
  try {
    const held = JSON.parse(sessionStorage.getItem("sk8-sleeve"));
    if (!held || held.slug !== boardKey() || !/^dye[0-3]$/.test(held.dye)) return;
    $("boardTitle").textContent = held.title;
    $("boardCount").textContent = held.count;
    $("boardSleeve").className = `sleeve ${held.dye}`;
    $("boardSleeve").style.viewTransitionName = `board-${held.slug}`;
  } catch {
    // nothing carried, or no storage: load() fills the sleeve in
  }
}

// a board that isn't public: one line, then the ride from the home page.
// the ride's markup is already in view.html (hidden); cover.js reads its
// elements when it loads, so it is imported only now, and only once.
let rideLoaded = false;
function notFound() {
  document.title = "not here — the crate — sk8 studio";
  $("boardTitle").textContent = "not here";
  const desc = $("boardDescription");
  desc.textContent =
    "this board isn't out right now.";
  desc.hidden = false;
  $("notHereInvite").hidden = false;
  $("notHereLinks").hidden = false;
  $("boardMeta").hidden = true;
  $("boardCount").textContent = "";
  $("boardSleeve").className = "sleeve yours";
  // no tracklist: the sleeve stands alone, the ride below it
  $("crateBoard").classList.add("alone");
  for (const id of ["body", "why", "items", "legend"]) $(id).hidden = true;
  const skip = $("skip");
  skip.textContent = "skip to the ride";
  skip.setAttribute("href", "#rideSection");
  $("rideSection").hidden = false;
  if (!rideLoaded) {
    rideLoaded = true;
    import("/cover.js");
  }
}

// the media of a visible artifact: text, image, audio or video
function artifactBody(artifact) {
  const box = el("div", "work");
  const content = artifact?.content ?? {};
  switch (artifact?.artifactType) {
    case "text":
      box.append(...markdownBody(content.html, content.text, "noteText"));
      break;
    case "image": {
      const src = httpsUrl(content.url);
      if (!src) break;
      const img = el("img");
      img.src = src;
      img.alt = content.alt ?? "";
      img.loading = "lazy";
      if (content.width && content.height) {
        img.width = content.width;
        img.height = content.height;
      }
      box.append(img);
      break;
    }
    case "audio":
    case "video": {
      const src = httpsUrl(content.url);
      if (!src) break;
      const media = el(artifact.artifactType);
      media.src = src;
      media.controls = true;
      media.preload = "none";
      if (content.alt) media.setAttribute("aria-label", content.alt);
      box.append(media);
      break;
    }
  }
  if (content.caption && box.childNodes.length) {
    box.append(el("p", "caption", content.caption));
  }
  return box.childNodes.length ? box : null;
}

// an uploaded source's picture, as the API sends it: only ever a path on the
// API itself
function sourcePicture(image) {
  if (typeof image?.url !== "string" || !image.url.startsWith("/public/collections/")) return null;
  const box = el("div", "work");
  const img = el("img");
  img.src = `${API}${image.url}`;
  img.alt = image.alt ?? "";
  img.loading = "lazy";
  if (image.width && image.height) {
    img.width = image.width;
    img.height = image.height;
  }
  box.append(img);
  return box;
}

// a record's two sides: the first half of the board is side A, the rest side B
function trackNo(index, count) {
  const sideA = Math.ceil(count / 2);
  return index < sideA ? `A${index + 1}` : `B${index - sideA + 1}`;
}

function item(entry, index, count) {
  const li = el("li");
  const kindParts = [];
  let body = [];
  let titleNode;

  if (entry.kind === "note") {
    const note = entry.note;
    // "noted : <month year>"; a hidden note has no date, so just "noted"
    const noted = note.createdAt ? plainDate(note.createdAt) : "";
    kindParts.push(noted ? `noted : ${noted}` : "noted");
    titleNode = el("span", "itemTitle", note.title);
    if (entry.visible && note.content) body = markdownBody(note.content.html, note.content.text, "noteText");
    if (entry.visible) body = [...body, sourcePicture(note.image)].filter(Boolean);
  } else if (entry.kind === "artifact") {
    const art = entry.artifact;
    // the artifact's own "when made" text, as written; empty shows nothing
    const made = art.metadata?.creationRange;
    if (typeof made === "string" && made.trim()) kindParts.push(made.trim());
    titleNode = el("span", "itemTitle", art.title);
    if (entry.visible) body = [artifactBody(art)].filter(Boolean);
  } else {
    const src = entry.source;
    const href = httpsUrl(src.url);
    titleNode = href
      ? externalLink(href, src.title, "itemTitle")
      : el("span", "itemTitle", src.title);
    // an external source shows title, link and medium only; its text never goes public
    if (entry.visible) {
      body = [src.artifact && artifactBody(src.artifact), sourcePicture(src.image)].filter(Boolean);
    }
  }

  // an external source is always "visible" by the API's rule; only things
  // that are really withheld get the dashed placeholder
  if (!entry.visible) {
    kindParts.push("still in the studio");
    li.className = "unseen";
  }

  const no = el("span", "pixel trackNo", trackNo(index, count));
  no.setAttribute("aria-hidden", "true");
  const words = el("div", "trackWords");
  if (kindParts.length) words.append(el("span", "pixel kind", kindParts.join(" · ")));
  words.append(titleNode);
  if (entry.gloss) words.append(el("p", "gloss", entry.gloss));
  if (entry.canvas?.title) words.append(el("p", "pixel canvasName", `from ${entry.canvas.title}`));
  words.append(...body);
  li.append(no, words);
  return li;
}

function why(arrangement) {
  const box = $("why");
  box.replaceChildren();
  if (!arrangement) {
    box.hidden = true;
    return;
  }
  box.append(el("h2", null, arrangement.title || "why these, in this order"));
  if (arrangement.text) box.append(...markdownBody(arrangement.textHtml, arrangement.text, "arrangementText"));
  for (const key of ACTS) {
    const text = arrangement.acts?.[key];
    if (!text) continue;
    box.append(el("h3", "pixel actName", key), ...markdownBody(arrangement.actsHtml?.[key], text, "arrangementText"));
  }
  box.hidden = false;
}

// the board the edge function put in the page. taken once: "try again", and any
// page without it, reads the API.
function carriedBoard() {
  const node = $("boardData");
  if (!node) return null;
  let data = null;
  try {
    data = JSON.parse(node.textContent);
  } catch {}
  node.remove();
  return typeof data?.collection?.id === "string" && Array.isArray(data.items) ? data : null;
}

// the board from the API, with its slug; null once the page has said why not
async function readBoard(key) {
  say("opening the board…");
  try {
    // the API reads by id only: a slug is found in the list first
    const { collections } = await getJSON("/public/collections");
    const found = findBoard(Array.isArray(collections) ? collections : [], key);
    // an unknown slug is not here; an unlisted uuid is still asked of the API
    // (the list may be briefly stale), which answers 404 for a private board
    const id = found?.board?.id ?? (UUID.test(key) ? key : null);
    if (!id) {
      notFound();
      return null;
    }
    const data = await getJSON(`/public/collections/${id}`);
    return { ...data, slug: found?.slug, boards: collections };
  } catch (err) {
    if (err.status === 404) notFound();
    else {
      say(
        err.status === 429
          ? "the crate is busy right now."
          : "the board didn't open. nothing is lost.",
        true,
      );
    }
    return null;
  }
}

function render({ collection, arrangement, items }) {
  document.title = `${collection.title} — the crate — sk8 studio`;
  $("boardTitle").textContent = collection.title;
  $("boardSleeve").className = `sleeve ${dyeOf(collection.id)}`;
  $("boardCount").textContent = things((items ?? []).length);

  const desc = $("boardDescription");
  desc.hidden = !collection.description;
  desc.textContent = collection.description ?? "";

  const metaEl = $("boardMeta");
  metaEl.textContent = `gathered by ${curatorName(collection.curator)}`;
  metaEl.hidden = false;

  why(arrangement);
  const list = $("items");
  const count = (items ?? []).length;
  list.replaceChildren(...(items ?? []).map((entry, i) => item(entry, i, count)));
  list.hidden = !count;
  $("tracksTitle").hidden = !count;
  $("legend").hidden = !(items ?? []).some((entry) => !entry.visible);
  status.hidden = true;
  $("boardFoot").hidden = false;
}

// the next board in the crate's order, round to the first. a board that came
// with the page has no list, so it is asked for after; a failure leaves the link out.
async function nextBoard(id, boards) {
  try {
    boards ??= (await getJSON("/public/collections")).collections;
    const at = boards.findIndex((b) => b.id === id);
    if (at === -1 || boards.length < 2) return;
    const next = (at + 1) % boards.length;
    const link = $("nextBoard");
    link.href = `/collections/${assignSlugs(boards)[next]}`;
    link.textContent = `next board: ${boards[next].title} →`;
    $("nextLine").hidden = false;
  } catch {
    // the board is already on the page; nothing to say
  }
}

async function load() {
  const key = boardKey();
  if (!key) return notFound();
  // no await when the board came with the page: it is filled in at once
  const carried = carriedBoard();
  const data = carried ?? (await readBoard(key));
  if (!data) return;
  // an old uuid link moves to the slug URL
  if (data.slug && key.toLowerCase() !== data.slug) {
    history.replaceState(null, "", `/collections/${data.slug}`);
  }
  render(data);
  nextBoard(data.collection.id, data.boards);
  // a board that came with the page is simply there: nothing to announce
  if (!carried) $("ready").textContent = `board ready, ${things((data.items ?? []).length)}`;
}

// the sleeve's side only sticks while it fits under the top bar (cover.css)
function fitSide() {
  const side = $("head");
  // 96: the 5rem it sticks at, and a little air below
  side.classList.toggle("fits", side.offsetHeight + 96 <= innerHeight);
}
new ResizeObserver(fitSide).observe($("head"));
addEventListener("resize", fitSide);

catchSleeve();
load();
