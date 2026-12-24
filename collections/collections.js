// the crate: every public collection, newest first (no curation, O3), flipped
// through sideways. a sentence above the row — "show me boards about …" — picks
// tags; a board shows when it carries every picked tag. a board's tags are its
// visible artifacts' tags (the API's boardTags). the picks live in the address,
// ?about=bread&about=sound, so a view can be shared and the back button works.
import { getJSON, el, curatorName, things } from "../api.js";
import { assignSlugs, dyeOf } from "./slugs.js";

const shelf = document.getElementById("shelf");
const status = document.getElementById("status");
const bin = document.getElementById("bin");
const lip = document.getElementById("lip");
const count = document.getElementById("count");
const list = document.getElementById("boards");
const order = document.getElementById("order");
const none = document.getElementById("none");

let boards = [];
let slugs = [];
let allTags = [];
let picked = [];
let menuOpen = false;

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

const total = (c) => (c?.sources ?? 0) + (c?.notes ?? 0) + (c?.artifacts ?? 0);
const tagsOf = (entry) => (Array.isArray(entry?.tags) ? entry.tags : []);
const matching = (tags) => boards.filter((b) => tags.every((t) => tagsOf(b).includes(t)));
const boardsWord = (n) => `${n} ${n === 1 ? "board" : "boards"}`;

function button(className, text, onClick) {
  const b = el("button", className, text);
  b.type = "button";
  b.addEventListener("click", onClick);
  return b;
}

// one moving moment: the sleeves reshuffle when the sentence changes
let shuffles = 0;
function shuffle(change) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || still) return change();
  // every sleeve is only named while they reshuffle (cover.css): between pages just the picked one is
  const mine = ++shuffles;
  document.documentElement.classList.add("shuffling");
  const t = document.startViewTransition(change);
  t.ready.catch(() => {});
  t.finished.catch(() => {}).then(() => {
    if (mine === shuffles) document.documentElement.classList.remove("shuffling");
  });
}

// the picked sleeve travels to its board's page. what it says goes ahead in
// sessionStorage, so view.js can dress that page's sleeve before the API answers.
function carry(li, held) {
  putBack();
  li.classList.add("going");
  try {
    sessionStorage.setItem("sk8-sleeve", JSON.stringify(held));
  } catch {
    // no storage: the board page opens as it always did
  }
}

function putBack() {
  for (const li of list.querySelectorAll(".going")) li.classList.remove("going");
}

// coming back with the browser's back button, the sleeve returns to its slot first
addEventListener("pagereveal", (event) => {
  if (event.viewTransition) event.viewTransition.finished.catch(() => {}).then(putBack);
  else putBack();
});

function sleeve(entry, slug) {
  const li = el("li");
  const a = el("a", `sleeve ${dyeOf(entry.id)}`);
  // pretty path: Netlify's _redirects and serve.json both answer it with view.html
  a.href = `/collections/${slug}`;
  li.style.setProperty("--board", `board-${slug}`);
  a.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; // a new tab: this page stays put
    carry(li, { slug, title: entry.title, dye: dyeOf(entry.id), count: things(total(entry.counts)) });
  });

  a.append(el("span", "sleeveTitle", entry.title));
  if (entry.description) a.append(el("span", "sleeveSay", entry.description));

  // tags are not shown on a sleeve; they live in the "show me boards about" picker

  const foot = el("span", "sleeveFoot");
  const meta = el("span", "pixel");
  meta.append(things(total(entry.counts)), el("br"), curatorName(entry.curator));
  const disc = el("span", "disc");
  disc.setAttribute("aria-hidden", "true");
  foot.append(meta, disc);
  a.append(foot);
  // the record behind the sleeve: it comes up out of the crate when the sleeve is pointed at
  const record = el("span", "record");
  record.setAttribute("aria-hidden", "true");
  li.append(record, a);
  return li;
}

// the last slot in the crate: an empty sleeve that points at the form
function yours() {
  const li = el("li");
  const a = el("a", "sleeve yours");
  a.href = "#apply";
  li.style.setProperty("--board", "board-yours");
  a.append(
    el("span", "sleeveTitle", "your board here"),
    el("span", "sleeveFoot pixel", "become a purist ↓"),
  );
  li.append(a);
  return li;
}

// a drawn cross for "take this tag out", no icon font or file
function cross() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 10 10");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", "M1.5 1.5l7 7M8.5 1.5l-7 7");
  svg.append(path);
  return svg;
}

// ---------- the address ----------

function readAddress() {
  const asked = new URLSearchParams(location.search).getAll("about");
  return [...new Set(asked.map((t) => t.trim().toLowerCase()))].filter((t) => allTags.includes(t));
}

function writeAddress() {
  const url = new URL(location.href);
  url.searchParams.delete("about");
  for (const t of picked) url.searchParams.append("about", t);
  if (url.href !== location.href) history.pushState(null, "", url);
}

function setPicked(next, focus) {
  picked = next;
  menuOpen = false;
  writeAddress();
  shuffle(() => render(focus));
}

// ---------- the sentence ----------

function sentence(focus) {
  const p = el("p", "say");
  p.append("show me boards about ");
  picked.forEach((t, i) => {
    if (i) p.append(el("span", "and", " and "));
    const chip = el("span", "chip", t);
    const out = button("chipOut", null, () => setPicked(picked.filter((x) => x !== t), "adder"));
    out.setAttribute("aria-label", `take out ${t}`);
    out.append(cross());
    chip.append(out);
    p.append(chip);
  });

  const rest = allTags.filter((t) => !picked.includes(t));
  if (rest.length) {
    const adder = el("span", "adder");
    const open = button("adderBtn", picked.length ? "+ and…" : "anything", () => {
      menuOpen = !menuOpen;
      render(menuOpen ? "menu" : "adder");
    });
    open.setAttribute("aria-expanded", String(menuOpen));
    open.setAttribute("aria-controls", "tagMenu");
    adder.append(open);

    if (menuOpen) {
      const menu = el("div", "tagMenu");
      menu.id = "tagMenu";
      menu.setAttribute("role", "group");
      menu.setAttribute("aria-label", "add an interest");
      for (const t of rest) {
        const n = matching([...picked, t]).length;
        const b = button(n ? null : "none", null, () => setPicked([...picked, t], "adder"));
        b.append(el("span", "tagName", t), el("span", "pixel", n ? boardsWord(n) : "none yet"));
        menu.append(b);
      }
      menu.addEventListener("keydown", menuKeys);
      adder.append(menu);
    }
    p.append(" ", adder);
  }
  lip.replaceChildren(p);

  const menu = lip.querySelector(".tagMenu");
  // keep the list on screen: on a wide screen it opens leftward near the right
  // edge; on a phone CSS drops it from the whole sentence instead
  if (menu && innerWidth > 600) {
    const room = document.documentElement.clientWidth - 8;
    if (menu.getBoundingClientRect().right > room) menu.classList.add("flipLeft");
    // still past an edge (a narrow window): slide it back inside the page
    const box = menu.getBoundingClientRect();
    const shift = box.left < 8 ? 8 - box.left : box.right > room ? room - box.right : 0;
    if (shift) menu.style.translate = `${shift}px 0`;
  }
  if (focus === "menu") menu?.querySelector("button")?.focus();
  if (focus === "adder") lip.querySelector(".adderBtn")?.focus({ preventScroll: true });
}

function menuKeys(event) {
  const items = [...event.currentTarget.querySelectorAll("button")];
  const at = items.indexOf(document.activeElement);
  if (event.key === "Escape") {
    menuOpen = false;
    render("adder");
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(at + step + items.length) % items.length]?.focus();
  }
}

// ---------- the row ----------

function render(focus) {
  const shown = matching(picked);
  if (allTags.length) sentence(focus);
  lip.hidden = !allTags.length;

  count.textContent = picked.length
    ? `${boardsWord(shown.length)} with all of these`
    : boardsWord(boards.length);

  if (shown.length) {
    list.replaceChildren(
      ...shown.map((entry) => sleeve(entry, slugs[boards.indexOf(entry)])),
      yours(),
    );
    list.hidden = false;
    none.hidden = true;
    list.scrollLeft = 0;
  } else {
    // nothing carries every pick: offer to drop each one, never a dead end
    list.hidden = true;
    none.hidden = false;
    none.replaceChildren(el("p", null, "nothing has all of those yet. drop one?"));
    for (const t of picked) {
      none.append(button("dropTag", `drop ${t}`, () => setPicked(picked.filter((x) => x !== t), "adder")));
    }
  }
}

document.addEventListener("click", (event) => {
  if (menuOpen && event.target.isConnected && !event.target.closest(".adder")) {
    menuOpen = false;
    render();
  }
});

addEventListener("popstate", () => {
  if (!boards.length) return;
  picked = readAddress();
  menuOpen = false;
  shuffle(() => render());
});

// "loading" holds the bin's room (cover.css): it goes however the load ends
async function load() {
  shelf.classList.add("loading");
  say("opening the crate…");
  bin.hidden = true;
  let data;
  try {
    data = await getJSON("/public/collections");
  } catch (err) {
    shelf.classList.remove("loading");
    say(
      err.status === 429
        ? "the crate is busy right now."
        : "the crate didn't open. nothing is lost.",
      true,
    );
    return;
  }
  shelf.classList.remove("loading");
  boards = Array.isArray(data?.collections) ? data.collections : [];
  if (!boards.length) {
    say("no boards yet.");
    // no need to wait for the first board to ask to join
    const go = el("a", null, "you can still ask to join ↓");
    go.href = "#apply";
    status.append(" ", go);
    return;
  }
  slugs = assignSlugs(boards);
  allTags = [...new Set(boards.flatMap(tagsOf))].sort();
  picked = readAddress();
  // a shared link naming a tag no board carries any more: tidy the address
  const tidy = new URL(location.href);
  tidy.searchParams.delete("about");
  for (const t of picked) tidy.searchParams.append("about", t);
  if (tidy.href !== location.href) history.replaceState(null, "", tidy);
  status.hidden = true;
  order.hidden = false;
  bin.hidden = false;
  render();
}

load();
