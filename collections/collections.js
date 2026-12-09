// the crate: every public collection, newest first (no curation, O3).
import { getJSON, el, curatorName, things } from "../api.js";
import { assignSlugs, dyeOf } from "./slugs.js";

const status = document.getElementById("status");
const list = document.getElementById("boards");
const order = document.getElementById("order");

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

function sleeve(entry, index, slug) {
  const li = el("li");
  const a = el("a", `sleeve ${dyeOf(entry.id)}`);
  // pretty path: Netlify's _redirects and serve.json both answer it with view.html
  a.href = `/collections/${slug}`;

  a.append(el("span", "sleeveTitle", entry.title));
  if (entry.description) a.append(el("span", "sleeveSay", entry.description));

  const foot = el("span", "sleeveFoot");
  const meta = el("span", "pixel");
  meta.append(things(total(entry.counts)), el("br"), curatorName(entry.curator));
  const disc = el("span", "disc");
  disc.setAttribute("aria-hidden", "true");
  foot.append(meta, disc);
  a.append(foot);
  li.append(a);
  return li;
}

// the last slot in the crate: an empty sleeve that points at the form
function yours() {
  const li = el("li");
  const a = el("a", "sleeve yours");
  a.href = "#apply";
  a.append(
    el("span", "sleeveTitle", "your board here"),
    el("span", "sleeveFoot pixel", "become a purist ↓"),
  );
  li.append(a);
  return li;
}

async function load() {
  say("opening the crate…");
  list.hidden = true;
  let data;
  try {
    data = await getJSON("/public/collections");
  } catch (err) {
    say(
      err.status === 429
        ? "the crate is busy right now."
        : "the crate didn't open. nothing is lost.",
      true,
    );
    return;
  }
  const boards = Array.isArray(data?.collections) ? data.collections : [];
  if (!boards.length) {
    say("no boards yet.");
    // no need to wait for the first board to ask to join
    const go = el("a", null, "you can still ask to join ↓");
    go.href = "#apply";
    status.append(" ", go);
    return;
  }
  status.hidden = true;
  order.hidden = false;
  const slugs = assignSlugs(boards);
  list.replaceChildren(...boards.map((entry, i) => sleeve(entry, i, slugs[i])), yours());
  list.hidden = false;
}

load();
