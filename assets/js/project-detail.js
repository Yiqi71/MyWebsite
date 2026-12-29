// 获取 URL 参数
const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get('id');

// Older links to featured projects should open their dedicated case studies.
if (projectId === 'hi') {
  window.location.replace('hi.html');
} else if (projectId === 'QC-webpage') {
  window.location.replace('quantum-atlas.html');
} else {
// 从 JSON 加载项目数据
fetch("data/projects.json")
  .then(response => response.json())
  .then(projects => {
    // 在数组里查找对应 id 的项目
    const project = projects.find(p => p.id === projectId);

    // 动态渲染页面
    if (project) {
      const { intro, remainingDetail } = splitProjectIntro(project.detail);
      const detailHtml = renderDetailBlocks(remainingDetail);
      document.title = project.title;
      document.getElementById('project-detail').innerHTML = `
        <section class="project-hero case-hero">
          <div class="project-detail-summary case-hero-copy">
            <h1>${project.title}${project.description ? ` <span>${project.description}</span>` : ""}</h1>
            ${intro ? `<div class="case-intro"><p>${intro}</p></div>` : ""}
            <dl class="case-meta">
              ${project.group ? `<div><dt>Project</dt><dd>${project.group}</dd></div>` : ""}
              ${project.date ? `<div><dt>Timeline</dt><dd>${project.date}</dd></div>` : ""}
            </dl>
          </div>
          <a class="hero-image" href="${project.image}" target="_blank" rel="noopener">
            <img src="${project.image}" alt="${project.title}">
          </a>
        </section>
      ` + detailHtml;
      const cover = document.querySelector('#project-detail .hero-image');
      const image = cover.querySelector('img');
      image.addEventListener('error', () => cover.remove(), { once: true });
      if (image.complete && !image.naturalWidth) cover.remove();
    } else {
      document.getElementById('project-detail').innerHTML = "<p>Coming soon...</p>";
    }
  })
  .catch(error => {
    console.error("加载项目数据失败:", error);
    document.getElementById('project-detail').innerHTML = "<p>无法加载项目数据。</p>";
  });

}

// Promote the existing introductory text into the hero, without duplicating it below.
function splitProjectIntro(detail) {
  const blocks = detail?.blocks;
  const first = blocks?.[0];
  if (first?.type !== "p" || !first.html) return { intro: "", remainingDetail: detail };

  const [intro, ...rest] = first.html.split(/<br\s*\/?\s*>/i);
  if (!intro.trim() || intro.length > 500 || /<(?:img|video|iframe|table|div|figure)\b/i.test(intro)) {
    return { intro: "", remainingDetail: detail };
  }

  const remainingBlocks = rest.length
    ? [{ ...first, html: rest.join("<br>") }, ...blocks.slice(1)]
    : blocks.slice(1);
  return { intro, remainingDetail: { ...detail, blocks: remainingBlocks } };
}

function renderDetailBlocks(detail) {
  if (!detail) {
    return "";
  }
  if (typeof detail === "string") {
    return detail;
  }
  if (!detail.blocks || !Array.isArray(detail.blocks) || !detail.blocks.length) {
    return "";
  }
  const blocksHtml = detail.blocks
    .map(block => {
      if (block.type === "link" && block.url) {
        return `<a href="${block.url}" target="_blank" class="underline"><p>${block.text || ""}</p></a>`;
      }
      return `<p>${block.html || ""}</p>`;
    })
    .join("");
  return `<div class="project-detail-blocks">${blocksHtml}</div>`;
}
