// the play page's two bookmarks: the #hash picks which game shows.
// without this script every section is simply on the page, and the bookmarks are jump links.

const bookmarks = document.getElementById("bookmarks");
const hero = document.querySelector("main > section.hero");
const games = [...document.querySelectorAll("main > section.game")];

function show(move) {
  const id = location.hash.slice(1);
  const open = games.find((g) => g.id === id) || null;

  bookmarks.hidden = Boolean(open);
  for (const g of games) g.hidden = g !== open;
  // the page's heading would only push an open game down: off screen, still there for screen readers
  hero.classList.toggle("visually-hidden", Boolean(open));

  if (!move) return;
  // land on the game (or back on the bookmarks), for eyes and for screen readers
  const where = open || bookmarks;
  where.scrollIntoView({ block: "start" });
  where.querySelector("h2")?.focus({ preventScroll: true });
}

// picking a ticket tears its stub off: the game is already there underneath
// while the stub falls (play.css), so nobody waits for it
function tear() {
  const ticket = [...bookmarks.querySelectorAll(".ticket")].find((a) => a.hash === location.hash);
  const stub = bookmarks.hidden ? null : ticket?.querySelector(".ticketStub");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!stub || still || !document.startViewTransition) return show(true);
  stub.classList.add("torn");
  const t = document.startViewTransition(() => {
    stub.classList.remove("torn");
    show(true);
  });
  t.ready.catch(() => {});
  t.finished.catch(() => {});
}

addEventListener("hashchange", tear);
show(Boolean(location.hash));
