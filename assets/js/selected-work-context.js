const selectedWorkBackLink = document.querySelector("[data-selected-work-back]");

if (selectedWorkBackLink) {
  const workLists = new Map([
    ["ai-product-design", "ai-product-design.html#selected"],
    ["ux-engineering", "ux-engineering.html#selected"],
    ["ux-engineering-all-works", "ux-engineering.html#all-works"]
  ]);
  const source = new URLSearchParams(window.location.search).get("from");
  const referrer = document.referrer ? new URL(document.referrer) : null;

  if (workLists.has(source)) {
    selectedWorkBackLink.href = workLists.get(source);
  } else if (referrer?.origin === window.location.origin) {
    const referringPage = referrer.pathname.split("/").pop();
    const referringList = workLists.get(referringPage?.replace(/\.html$/, ""));
    if (referringList) {
      selectedWorkBackLink.href = referringList;
    } else if ((!referringPage || referringPage === "index.html") && referrer.hash === "#other-works") {
      selectedWorkBackLink.href = "index.html#other-works";
    }
  }
}
