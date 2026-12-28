// The Back link goes to the appropriate work list. When the immediately
// preceding native history entry is that list, traverse it to restore scroll.
(() => {
  const link = document.querySelector("[data-selected-work-back]");
  if (!link) return;

  const lists = new Map([
    ["ai-product-design", "./#selected"],
    ["ux-engineering", "./#dunes"],
    ["ux-engineering-all-works", "./#other-works"],
    ["other-works", "./#other-works"]
  ]);
  const source = new URLSearchParams(location.search).get("from");
  if (lists.has(source)) link.href = lists.get(source);
  const fallback = link.href;
  const home = new URL("./", location.href);
  const legacyHome = new URL("index.html", home);

  function previousList() {
    const nav = window.navigation;
    const index = nav?.currentEntry?.index;
    if (!Number.isInteger(index) || index < 1 || !nav.canGoBack) return null;
    const entry = nav.entries()[index - 1];
    if (!entry?.url) return null;
    const url = new URL(entry.url);
    return url.origin === home.origin &&
      [home.pathname, legacyHome.pathname].includes(url.pathname) ? entry : null;
  }

  function updateLink() {
    const previous = previousList();
    if (!previous) {
      link.href = fallback;
      return;
    }
    const url = new URL(previous.url);
    // Preserve the list anchor and query even for an old bookmarked pathname.
    if (url.pathname === legacyHome.pathname) url.pathname = home.pathname;
    link.href = url.href;
  }

  updateLink();
  window.addEventListener("pageshow", updateLink);
  link.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    const previous = previousList();
    if (!previous) return; // The ordinary href is always a working fallback.
    event.preventDefault();
    history.back();
  });
})();
