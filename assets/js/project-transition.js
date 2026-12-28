// Cross-document View Transitions enhance ordinary browser navigation. No
// click interception, iframe, pushState, or artificial history entries.
(() => {
  const root = document.documentElement;
  const projectPages = new Set([
    "waybox.html", "ecornell-reporting-assistant.html", "dunes-dictionary.html",
    "ai-interviewer-vr.html", "hi.html", "quantum-atlas.html",
    "portfolio-detail.html", "project-detail.html"
  ]);

  function pageKind(url) {
    if (!url) return null;
    const page = new URL(url, location.href);
    if (page.origin !== location.origin) return null;
    const filename = page.pathname.split("/").pop();
    if (!filename || filename === "index.html") return "list";
    return projectPages.has(filename) ? "project" : null;
  }

  function direction(activation) {
    const from = pageKind(activation?.from?.url);
    const to = pageKind(activation?.entry?.url);
    if (from === "list" && to === "project") return "enter";
    if (from === "project" && to === "list") return "exit";
    if (from === "project" && to === "project" && activation.from.url !== activation.entry.url) {
      return activation.entry.index < activation.from.index ? "exit" : "enter";
    }
    return null;
  }

  function configure(transition, activation) {
    if (!transition) return;
    const mode = direction(activation);
    if (!mode || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      transition.skipTransition();
      return;
    }
    root.dataset.projectTransition = mode;
    // A cached page can be revealed again; don't leave stale animation state.
    const clear = () => {
      if (root.dataset.projectTransition === mode) delete root.dataset.projectTransition;
    };
    transition.finished.then(clear, clear);
  }

  window.addEventListener("pageswap", event => configure(event.viewTransition, event.activation));
  window.addEventListener("pagereveal", event => configure(event.viewTransition, window.navigation?.activation));
})();
