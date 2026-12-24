// the radio: every on-air channel (up to five per purist), one at a time on a dial.
// a channel is a playlist's links table (the first table in its text, rendered
// by the API: markdownBody) and the arrangement note its maker picked.
import { getJSON, el, markdownBody, curatorName } from "../api.js";

const ACTS = ["intro", "complication", "confrontation", "resolution"];

// the playlist's links table, links only: one row per row that holds a link,
// one cell per link, named by its words (a bare url by the row's plain cell). a table with no links shows as sent.
// hand copy in the studio's RadioPreview (linkRows) — change both.
function siteOf(href) {
  try { return new URL(href).hostname.replace(/^www\./, ""); } catch { return "link"; }
}

const isUrl = (t) => /^https?:\/\//i.test(t);

// only a web address (http or https) becomes a link; anything else is dropped.
function webUrl(href) {
  try { return ["http:", "https:"].includes(new URL(href).protocol); } catch { return false; }
}

function linksList(html) {
  if (typeof html !== "string" || !html) return [];
  // DOMParser builds an inert document: nothing in it loads or runs, unlike innerHTML
  const box = new DOMParser().parseFromString(html, "text/html");
  const rows = [];
  for (const tr of box.querySelectorAll("tbody tr")) {
    const links = [...tr.querySelectorAll("a[href]")].filter((a) => webUrl(a.href));
    if (!links.length) continue;
    // a bare url is no name: the row's plain cell ("Morning") names it, else its site
    const plain = [...tr.cells].find((td) => !td.querySelector("a") && td.textContent.trim());
    const row = el("tr");
    for (const a of links) {
      const own = a.textContent.trim();
      const name = own && !isUrl(own) ? own : plain?.textContent.trim() || siteOf(a.href);
      const out = el("a", null, name);
      out.href = a.href;
      out.target = "_blank";
      out.rel = "noopener noreferrer";
      out.setAttribute("aria-label", `listen on ${name} (opens in a new tab)`);
      const td = el("td");
      td.append(out);
      row.append(td);
    }
    rows.push(row);
  }
  if (!rows.length) return markdownBody(html, "", "linksTable");
  const tbody = el("tbody");
  tbody.append(...rows);
  const table = el("table");
  table.append(tbody);
  const wrap = el("div", "linksTable");
  wrap.append(table);
  return [wrap];
}

const $ = (id) => document.getElementById(id);
const status = $("status");
const dial = $("dial");
const stops = $("stops");
const names = $("names");
const dialLive = $("dialLive");
const channelEl = $("channel");
const mark = el("li", "dialMark");
mark.setAttribute("aria-hidden", "true");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

let channels = [];
let at = 0;

function say(text, retry) {
  status.hidden = false;
  status.replaceChildren(text);
  if (retry) {
    const btn = el("button", "textBtn", "try again");
    btn.type = "button";
    btn.addEventListener("click", load);
    status.append(" ", btn);
  }
}

// which way the dial turned: 1 right, -1 left. the knob on that side gives a small twist
function twist(way) {
  if (reduced.matches) return;
  $(way < 0 ? "prev" : "next").animate(
    [{ rotate: "0deg" }, { rotate: `${way * 28}deg`, offset: 0.35 }, { rotate: "0deg" }],
    { duration: 260, easing: "ease-out" },
  );
}

function show(index, announce, way = 1) {
  at = (index + channels.length) % channels.length;
  const c = channels[at];

  // the heading reads "name - description" (the description smaller); no description, just the name
  const desc = c.description?.trim();
  $("channelName").replaceChildren(c.name, ...(desc ? [el("span", "channelDesc", ` - ${desc}`)] : []));
  $("channelMeta").textContent = `curated by ${curatorName(c.maker)}`;
  const list = $("channelPlaylist");
  list.textContent = c.playlist?.title ?? "";
  list.hidden = !c.playlist?.title;

  $("links").replaceChildren(...linksList(c.playlist?.linksHtml));

  const why = $("why");
  why.replaceChildren();
  why.open = false;
  const a = c.arrangement;
  if (a && (a.textHtml || a.actsHtml)) {
    why.append(el("summary", null, "arrangement"));
    if (a.textHtml) why.append(...markdownBody(a.textHtml, "", "arrangementText"));
    for (const key of ACTS) {
      const html = a.actsHtml?.[key];
      if (html) why.append(el("h4", "pixel actName", `act ${ACTS.indexOf(key) + 1}: ${key}`), ...markdownBody(html, "", "arrangementText"));
    }
    why.hidden = false;
  } else why.hidden = true;


  names.querySelectorAll("button").forEach((b, i) => {
    if (i === at) b.setAttribute("aria-current", "true");
    else b.removeAttribute("aria-current");
  });
  placeMark();
  keepNameInView();
  if (announce) {
    // the card slides in from the side the dial turned towards, none with reduced motion
    if (!reduced.matches) {
      channelEl.style.setProperty("--way", way);
      channelEl.classList.remove("fade");
      void channelEl.offsetWidth;
      channelEl.classList.add("fade");
    }
  }
  if (announce) dialLive.textContent = `channel ${at + 1} of ${channels.length}: ${c.name}`;
  // the url remembers the station, so a shared link tunes to it
  try {
    history.replaceState(null, "", `#${c.id}`);
  } catch {
    // a sandboxed preview: the dial still turns
  }
}

// the ember tick slides to the current stop
function placeMark() {
  const btn = stops.querySelectorAll("button")[at];
  if (!btn) return;
  const x = btn.offsetLeft + btn.offsetWidth / 2 - 5;
  mark.style.transform = `translateX(${x}px)`;
  const face = stops.parentElement;
  const left = btn.offsetLeft - (face.clientWidth - btn.offsetWidth) / 2;
  face.scrollTo({ left, behavior: reduced.matches ? "auto" : "smooth" });
}

// many stations: the list of names scrolls inside itself, never the page
function keepNameInView() {
  const btn = names.querySelectorAll("button")[at];
  if (btn) names.scrollTop = btn.offsetTop - (names.clientHeight - btn.offsetHeight) / 2;
}

function tune(i) {
  if (i !== at) show(i, true, i < at ? -1 : 1);
}

function buildDial() {
  stops.replaceChildren(
    ...channels.map((c, i) => {
      const li = el("li");
      const b = el("button", "dialStop");
      b.type = "button";
      b.tabIndex = -1;
      b.title = c.name;
      b.append(el("span", "dialTick"));
      b.addEventListener("click", () => {
        tune(i);
        // focus moves to the name: the tick is hidden from screen readers
        names.querySelectorAll("button")[i].focus({ preventScroll: true });
      });
      li.append(b);
      return li;
    }),
    mark,
  );
  names.replaceChildren(
    ...channels.map((c, i) => {
      const li = el("li");
      const b = el("button", "dialName", c.name);
      b.type = "button";
      b.addEventListener("click", () => tune(i));
      li.append(b);
      return li;
    }),
  );
  const many = channels.length > 1;
  dial.hidden = !many;
  $("prev").disabled = !many;
  $("next").disabled = !many;
}

function step(way) {
  twist(way);
  show(at + way, true, way);
}

$("prev").addEventListener("click", () => step(-1));
$("next").addEventListener("click", () => step(1));
dial.addEventListener("keydown", (e) => {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  e.preventDefault();
  const inNames = names.contains(document.activeElement);
  step(e.key === "ArrowLeft" ? -1 : 1);
  if (inNames) names.querySelectorAll("button")[at]?.focus();
});
window.addEventListener("resize", () => channels.length && placeMark());

async function load() {
  say("tuning in…");
  let data;
  try {
    data = await getJSON("/public/radio");
  } catch (err) {
    say(err.status === 429 ? "the radio is busy right now." : "the radio didn't tune in. nothing is lost.", true);
    return;
  }
  channels = Array.isArray(data?.channels) ? data.channels : [];
  if (!channels.length) {
    say("nothing on air right now. the studio is still tuning in.");
    return;
  }
  status.hidden = true;
  buildDial();
  const wanted = channels.findIndex((c) => `#${c.id}` === location.hash);
  $("channel").hidden = false;
  dial.hidden = channels.length < 2;
  show(wanted === -1 ? 0 : wanted, false);
}

load();
