const urlParams = new URLSearchParams(window.location.search);
const portfolioProjectId = urlParams.get("id");
const detailRoot = document.getElementById("project-detail");

if (portfolioProjectId === "portfolio-5" || portfolioProjectId === "portfolio-6") {
    const destination = portfolioProjectId === "portfolio-5"
        ? "dunes-dictionary.html"
        : "ai-interviewer-vr.html";
    window.location.replace(destination);
}

if (portfolioProjectId !== "portfolio-5" && portfolioProjectId !== "portfolio-6") fetch("data/portfolio-projects.json")
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
    })
    .then(projects => {
        const project = projects.find(item => item.id === portfolioProjectId);
        if (!project) {
            detailRoot.innerHTML = "<p>Coming soon...</p>";
            return;
        }

        document.title = project.title || "Portfolio Detail";
        const pages = (project.images || []).map((src, index) => {
            if (index === 0 && src === project.cover) return "";
            return `<img src="${src}" alt="${project.title} page ${index + 1}">`;
        });
        detailRoot.innerHTML = `
            <section class="project-hero">
                <div class="project-detail-summary">
                    <h1>${project.title}</h1>
                    <p>${project.description}</p>
                </div>
                <a class="hero-image" href="${project.cover}" target="_blank" rel="noopener">
                    <img src="${project.cover}" alt="${project.title} cover">
                </a>
            </section>
        ` + pages.join("");
    })
    .catch(error => {
        console.error("Failed to load portfolio project data:", error);
        detailRoot.innerHTML = "<p>Unable to load portfolio project data.</p>";
    });
