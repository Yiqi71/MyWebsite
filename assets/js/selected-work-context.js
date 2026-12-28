// The Back link goes to the appropriate work list. When the immediately
// preceding native history entry is that list, traverse it to restore scroll.
(() => {
  const link = document.querySelector("[data-selected-work-back]");
  if (!link) return;

  const lists = new Map([
    ["ai-product-design", "index.html#selected"],
    ["ux-engineering", "index.html#dunes"],
    ["ux-engineering-all-works", "index.html#other-works"],
    ["other-works", "index.html#other-works"]
  ]);
  const source = new URLSearchParams(location.search).get("from");
  if (lists.has(source)) link.href = lists.get(source);
  const fallback = link.href;
  const home = new URL("index.html", location.href);
  const directory = new URL(".", home);

  function previousList() {
    const nav = window.navigation;
    const index = nav?.currentEntry?.index;
    if (!Number.isInteger(index) || index < 1 || !nav.canGoBack) return null;
    const entry = nav.entries()[index - 1];
    if (!entry?.url) return null;
    const url = new URL(entry.url);
    return url.origin === home.origin &&
      [home.pathname, directory.pathname].includes(url.pathname) ? entry : null;
  }

  function updateLink() {
    link.href = previousList()?.url || fallback;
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
