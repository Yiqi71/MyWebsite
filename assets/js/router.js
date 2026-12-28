const main = document.querySelector("main");

const portfolioBut = document.getElementById("nav-portfolio");
const otherWorksBut = document.getElementById("nav-other-works");
const aboutBut = document.getElementById("nav-about");
let projectsPromise = null;
let tinyThingsPromise = null;
let tinyWidget = null;

function loadProjects() {
    if (!projectsPromise) {
        projectsPromise = fetch("data/projects.json")
            .then(response => response.json())
            .catch(error => {
                console.error("Failed to load projects.json:", error);
                return [];
            });
    }
    return projectsPromise;
}

function loadTinyThings() {
    if (!tinyThingsPromise) {
        tinyThingsPromise = fetch("data/tinies.json")
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return response.json();
            })
            .catch(error => {
                console.error("Failed to load tinies.json:", error);
                return [];
            });
    }
    return tinyThingsPromise;
}

function renderByHash({ restoreScroll = false } = {}) {
    const section = window.location.hash.slice(1) || "portfolio";
    setActiveSection(section, { restoreScroll });
}

function setActiveSection(section, { restoreScroll = false } = {}) {
    for (const link of [portfolioBut, otherWorksBut, aboutBut]) {
        link.removeAttribute("aria-current");
    }
    if (["portfolio", "selected", "dunes"].includes(section)) {
        renderPortfolio();
        setTinyWidgetVisibility(false);
        portfolioBut.setAttribute("aria-current", "page");
        main.className = "ux-main ux-portfolio";
        if (!restoreScroll) {
            if (section === "portfolio") scrollToTop();
            else document.getElementById(section).scrollIntoView({ block: "start" });
        }
        return;
    }
    if (section === "about") {
        renderAbout();
        setTinyWidgetVisibility(false);
        aboutBut.setAttribute("aria-current", "page");
        main.className = "ux-main ux-index-about";
        if (!restoreScroll) scrollToTop();
        return;
    }
    renderOtherWorks();
    setTinyWidgetVisibility(true);
    otherWorksBut.setAttribute("aria-current", "page");
    if (!restoreScroll) scrollToTop();
}

// Preserve native hash navigation between the main sections. On a full-page
// history traversal, let the browser restore the list’s original scroll.
window.addEventListener("hashchange", () => renderByHash());
renderByHash({ restoreScroll: performance.getEntriesByType("navigation")[0]?.type === "back_forward" });

function renderPortfolio() {
    main.innerHTML = `
        <header class="ux-hero">
            <div>
                <h1>Hello, I’m Yiqi.</h1>
                <p class="ux-lede">I’m a product designer studying Information Science at Cornell, with experience in design engineering and full-stack development. I design and build interactive, AI-enabled products.</p>
            </div>
            <div class="ux-actions">
                <a class="ux-text-link" href="https://github.com/Yiqi71" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            </div>
        </header>
        <section id="selected" class="ux-section" aria-labelledby="portfolio-work-title">
            <h2 id="portfolio-work-title" class="ux-section-tag">Selected Work</h2>
            <article class="ux-card">
                <div class="ux-media"><img alt="Waybox website and connected app interfaces" src="PortfolioPics/waybox-cover.png" loading="eager" width="1583" height="994"></div>
                <div class="ux-card-copy">
                    <h3><a class="ux-project-link" href="waybox.html">Waybox</a></h3>
                    <p class="ux-card-meta project-meta"><span><time datetime="2026">2026</time></span> <span class="project-tag">Website live</span> <span class="project-tag">App in development</span></p>
                    <p class="ux-card-description">I led the design of the Waybox companion app and delivered the first complete set of app flows, screens, and a Figma UI kit. I also helped design the product website.</p>
                </div>
            </article>
            <article class="ux-card">
                <div class="ux-media"><img src="eCornell%20AI%20Reporting%20Assistant/dashboard-overview.png" alt="eCornell dashboard with organization-wide metrics and contracts that need attention" width="2940" height="1670" loading="lazy"></div>
                <div class="ux-card-copy">
                    <h3><a class="ux-project-link" href="ecornell-reporting-assistant.html">eCornell AI Reporting Assistant</a></h3>
                    <p class="ux-card-meta project-meta"><span>Sep–Dec 2026</span> <span class="project-tag">Sponsored team prototype</span> <span class="project-tag">UX design and Vue development</span></p>
                    <p class="ux-card-description">I designed how administrators create and verify reports using templates or AI chat, then built a Vue dashboard for tracking learner progress across enterprise contracts.</p>
                </div>
            </article>
            <article class="ux-card" id="dunes">
                <div class="ux-media"><img alt="Dunes Dictionary interactive concept map and open entry" src="DunesDictionary/cover.png" loading="lazy" width="2940" height="1846"></div>
                <div class="ux-card-copy">
                    <h3><a class="ux-project-link" href="dunes-dictionary.html">Dunes Dictionary</a></h3>
                    <p class="ux-card-meta project-meta"><span><time datetime="2025-08">Aug</time>–<time datetime="2025-10">Oct 2025</time></span> <span class="project-tag">Launched website</span> <span class="project-tag">Full-stack development</span></p>
                    <p class="ux-card-description">An interactive dictionary and connected concept map. I contributed to the UI/UX and independently built the public website and admin tools for analytics and Excel-based content updates as part of a six-person team.</p>
                    <div class="ux-card-links">
                        <a class="ux-resource-link" href="https://dunes-dictionary.com/" target="_blank" rel="noopener noreferrer">Live site ↗</a>
                        <a class="ux-resource-link" href="https://github.com/Yiqi71/dunes_dictionary_public" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                    </div>
                </div>
            </article>
            <article class="ux-card">
                <div class="ux-media"><img alt="Two people viewing the Behind the Ad Slot website on a monitor" src="PortfolioPics/behind-ad-slot-cover.png" loading="lazy" width="1962" height="1220"></div>
                <div class="ux-card-copy">
                    <h3><a class="ux-project-link" href="portfolio-detail.html?id=portfolio-4">Behind the Ad Slot</a></h3>
                    <p class="ux-card-meta project-meta"><span><time datetime="2025-11">Nov</time>–<time datetime="2025-12">Dec 2025</time></span> <span class="project-tag">AI-powered website</span></p>
                    <p class="ux-card-description">A website that uses an AI API to identify the styles of an outfit and its surroundings, then recommends real products. An informal evaluation explored how recommendation metrics might affect purchase interest.</p>
                </div>
            </article>
        </section>
    `;
}

function renderOtherWorks() {
    const additionalWorks = [
        {
            id: "hi",
            title: "Hi~",
            date: "Apr 2025",
            tagLabel: "Three.js",
            description: "A responsive 3D character I designed and built for the web in 24 hours.",
            image: "ProjectPics/hi_1.png",
            href: "hi.html?from=other-works"
        },
        {
            id: "QC-webpage",
            title: "The Quantum Atlas",
            date: "Feb 2025",
            tagLabel: "Front-end development",
            description: "I built the front end, responsive layouts, and interactions for this science visualization site.",
            image: "ProjectPics/QC-webpage_1.jpg",
            href: "quantum-atlas.html?from=other-works"
        },
        {
            id: "ai-interviewer-vr",
            title: "AI interviewer in VR",
            date: "Ongoing",
            tagLabel: "Mixed-methods research",
            description: "A study with 58 participants comparing AI-led and human-led sensitive interviews in VR.",
            href: "ai-interviewer-vr.html?from=other-works"
        },
        {
            id: "portfolio-3",
            title: "Legends at NYU",
            date: "Oct 2024–Dec 2025",
            tagLabel: "Board game",
            description: "A collaborative board game that helps international students get involved at NYU.",
            image: "PortfolioPics/3-1.png",
            href: "portfolio-detail.html?id=portfolio-3&amp;from=other-works"
        },
        {
            id: "portfolio-2",
            title: "UnderCurrent",
            date: "Sep–Dec 2025",
            tagLabel: "UI/UX design",
            description: "A reflection app that helps fans explore what shapes emotional risk.",
            image: "PortfolioPics/2-1.png",
            href: "portfolio-detail.html?id=portfolio-2&amp;from=other-works"
        },
        {
            id: "portfolio-1",
            title: "Chirp",
            date: "Feb–Oct 2025",
            tagLabel: "Service design",
            description: "A communication system that connects older adults with community services and county responders.",
            image: "PortfolioPics/1-1.png",
            href: "portfolio-detail.html?id=portfolio-1&amp;from=other-works"
        }
    ];
    const projectIds = [
        "bk-trees", "Kiwi", "popcorn-rain", "zeroth",
        "data-collector", "ballance", "light-of-connection", "oops",
        "moons-on-sale", "a-plate", "GBG-car", "life-of-a-drink", "whispers"
    ];

    main.className = "ux-main ux-other-works";
    main.innerHTML = `
        <section class="ux-section" aria-labelledby="other-works-title">
            <h1 id="other-works-title" class="ux-visually-hidden">Other Works</h1>
            <div class="ux-other-masonry">${additionalWorks.map(renderProjectCard).join("")}</div>
        </section>
    `;

    const gallery = main.querySelector(".ux-other-masonry");
    loadProjects().then(projects => {
        const projectMap = new Map(projects.map(project => [project.id, project]));
        gallery.insertAdjacentHTML("beforeend", projectIds
            .map(id => projectMap.get(id))
            .filter(Boolean)
            .map(renderProjectCard)
            .join(""));
    });
}

function renderProjectCard(project) {
    const title = project.title || "";
    const description = project.description || "";
    const date = project.date || "";
    const href = project.href || `project-detail.html?id=${project.id}&amp;from=other-works`;
    const image = project.image ? `<img alt="" src="${project.image}" loading="lazy">` : "";
    return `
        <article id="${project.id}" class="ux-other-card">
            <a href="${href}">
                ${image}
                <div class="ux-other-card-copy">
                    <h2>${title}</h2>
                    <p class="ux-card-meta project-meta"><span>${date}</span>${project.tagLabel ? ` <span class="project-tag">${project.tagLabel}</span>` : ""}</p>
                    <p>${description}</p>
                </div>
            </a>
        </article>
    `;
}

function renderAbout() {
    main.innerHTML = `
        <section class="ux-section ux-about" aria-labelledby="index-about-title">
            <p class="ux-section-tag">About</p>
            <div>
                <h1 id="index-about-title">Hi, I'm Yiqi Chen, a first-year MPS student in Information Science at Cornell University and a graduate of NYU IMA.</h1>
                <p>I am a designer working on systems where participation is risky, uneven, or incomplete. My work examines how responsibility is assigned when people hesitate, stay silent, or express themselves imperfectly. Instead of asking individuals to perform better, I design structures that help institutions interpret signals and act responsibly.</p>
                <p>Feel free to explore my work and get in touch!</p>
            </div>
        </section>
    `;
}

function scrollToTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

function ensureTinyWidget() {
    if (tinyWidget) {
        return tinyWidget;
    }
    const root = document.createElement("div");
    root.className = "tiny-widget";
    root.innerHTML = `
        <button class="tiny-widget-trigger" type="button" aria-label="Open today's tiny thing">?</button>
        <div class="tiny-widget-overlay" aria-hidden="true"></div>
        <section class="tiny-widget-modal" role="dialog" aria-modal="true" aria-labelledby="tiny-widget-title">
            <button class="tiny-widget-close-icon" type="button" aria-label="Close tiny thing modal">&times;</button>
            <p class="tiny-widget-eyebrow">Today's tiny thing</p>
            <h2 id="tiny-widget-title" class="tiny-widget-title">Loading...</h2>
            <p class="tiny-widget-desc">Picking today's interaction.</p>
            <div class="tiny-widget-actions">
                <a class="tiny-widget-play" href="tiny/">Play now</a>
            </div>
        </section>
    `;
    document.body.appendChild(root);

    const trigger = root.querySelector(".tiny-widget-trigger");
    const overlay = root.querySelector(".tiny-widget-overlay");
    const closeButton = root.querySelector(".tiny-widget-close-icon");
    const playLink = root.querySelector(".tiny-widget-play");
    const titleEl = root.querySelector(".tiny-widget-title");
    const descEl = root.querySelector(".tiny-widget-desc");
    const modal = root.querySelector(".tiny-widget-modal");

    if (!trigger || !overlay || !closeButton || !playLink || !titleEl || !descEl || !modal) {
        return null;
    }

    const openModal = () => {
        if (!root.classList.contains("is-visible")) {
            return;
        }
        root.classList.add("is-open");
    };

    const closeModal = () => {
        root.classList.remove("is-open");
    };

    trigger.addEventListener("click", openModal);
    closeButton.addEventListener("click", closeModal);
    overlay.addEventListener("click", closeModal);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    tinyWidget = {
        root,
        titleEl,
        descEl,
        playLink,
        closeModal
    };

    return tinyWidget;
}

function getLocalDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function hashString(input) {
    let hash = 5381;
    for (let i = 0; i < input.length; i += 1) {
        hash = ((hash << 5) + hash) + input.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash);
}

function pickDailyTiny(tinyList, date = new Date()) {
    if (!Array.isArray(tinyList) || tinyList.length === 0) {
        return null;
    }
    const dateKey = getLocalDateKey(date);
    const index = hashString(dateKey) % tinyList.length;
    return tinyList[index];
}

function setTinyWidgetVisibility(shouldShow) {
    const widget = ensureTinyWidget();
    if (!widget) {
        return;
    }
    widget.root.classList.toggle("is-visible", shouldShow);
    if (!shouldShow) {
        widget.closeModal();
        return;
    }
    renderDailyTinyThing();
}

function renderDailyTinyThing() {
    const widget = ensureTinyWidget();
    if (!widget) {
        return;
    }

    loadTinyThings().then(tinyList => {
        const todayTiny = pickDailyTiny(tinyList);
        if (!todayTiny) {
            widget.titleEl.textContent = "Today's game is: coming soon";
            widget.descEl.textContent = "No mini interactions are listed yet.";
            widget.playLink.textContent = "See tiny archive";
            widget.playLink.setAttribute("href", "tiny/");
            return;
        }
        const title = todayTiny.title || "Untitled tiny thing";
        widget.titleEl.textContent = `Today's game is: ${title}`;
        widget.descEl.textContent = todayTiny.desc || "A small daily interaction.";
        widget.playLink.textContent = "Play now";
        widget.playLink.setAttribute("href", `tiny/${todayTiny.slug}/`);
    });
}
