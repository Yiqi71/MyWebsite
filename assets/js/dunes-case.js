const caseVideos = document.querySelectorAll(".dunes-page video");
caseVideos.forEach(video => {
  video.addEventListener("play", () => {
    caseVideos.forEach(other => {
      if (other !== video && !other.paused) other.pause();
    });
  });
});

document.querySelectorAll(".dunes-demo").forEach(demo => {
  const tabList = demo.querySelector(".dunes-demo-tabs");
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
  tabList.style.setProperty("--tab-count", tabs.length);

  function selectDemo(index) {
    tabList.style.setProperty("--active-tab", index);
    tabs.forEach((tab, position) => {
      const selected = position === index;
      const panel = panels[position];
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panel.hidden = !selected;
      if (!selected) {
        const video = panel.querySelector("video");
        if (video && !video.paused) video.pause();
      }
    });
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;
    tab.addEventListener("click", () => selectDemo(index));
    tab.addEventListener("keydown", event => {
      const destination = {
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!Object.hasOwn(destination, event.key)) return;
      event.preventDefault();
      const next = destination[event.key];
      selectDemo(next);
      tabs[next].focus();
    });
  });

  selectDemo(0);
  tabList.hidden = false;
});
