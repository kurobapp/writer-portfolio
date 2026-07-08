/* くろばっぷ Portfolio — 墨と波 */

// ---------- データ読み込み ----------
async function loadData() {
    try {
        const res = await fetch("data.json");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        renderSkills(data.skills);
        renderWorks(data.works);
        renderPosts(data.posts);
    } catch (err) {
        console.error("data.json の読み込みに失敗しました:", err);
    }
}

function renderSkills(skills) {
    const container = document.getElementById("skill-container");
    if (!container) return;
    container.innerHTML = skills
        .map(
            (s) => `
        <div class="skill-card ${s.type}">
            <h3>${s.category}</h3>
            <p>${s.detail}</p>
        </div>`
        )
        .join("");
}

function renderWorks(works) {
    const grid = document.getElementById("project-grid");
    if (!grid) return;
    grid.innerHTML = works
        .map(
            (w) => `
        <article class="project-card${w.featured ? " featured" : ""}" data-type="${w.type}">
            <span class="project-tag">${w.tag}</span>
            <h3>${w.title}</h3>
            <p>${w.description}</p>
            <ul class="tech-list">
                ${w.tech.map((t) => `<li>${t}</li>`).join("")}
            </ul>
            ${
                w.link
                    ? `<a class="project-link" href="${w.link}" target="_blank" rel="noopener">${w.linkText}</a>`
                    : ""
            }
        </article>`
        )
        .join("");
}

function renderPosts(posts) {
    const list = document.getElementById("post-list");
    if (!list) return;
    if (!posts || posts.length === 0) {
        list.innerHTML = `
            <div class="post-empty">
                <span class="post-empty-seal" aria-hidden="true">墨</span>
                <p>ブログは現在準備中です。近日、最初の記事を公開予定。</p>
            </div>`;
        return;
    }
    list.innerHTML = posts
        .map((p) => {
            const title = p.url
                ? `<a href="${p.url}" target="_blank" rel="noopener">${p.title}</a>`
                : `<span>${p.title}<small class="post-soon">(近日公開)</small></span>`;
            return `
        <article class="post-item">
            <div class="post-meta">
                <time class="mono" datetime="${p.date}">${p.date.replaceAll("-", ".")}</time>
                <span class="post-tag">${p.tag}</span>
            </div>
            <h3 class="post-title">${title}</h3>
            <p class="post-desc">${p.description}</p>
        </article>`;
        })
        .join("");
}

// ---------- Works フィルター ----------
document.getElementById("works-filter")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-filter]");
    if (!btn) return;
    document
        .querySelectorAll("#works-filter button")
        .forEach((b) => b.classList.toggle("active", b === btn));
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
        card.classList.toggle(
            "hidden",
            filter !== "all" && card.dataset.type !== filter
        );
    });
});

// ---------- スクロール出現 ----------
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ---------- プログレスバー ----------
const progressBar = document.getElementById("progress-bar");
window.addEventListener(
    "scroll",
    () => {
        const max =
            document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? window.scrollY / max : 0;
        progressBar.style.width = `${ratio * 100}%`;
    },
    { passive: true }
);

// ---------- メールコピー ----------
const copyBtn = document.getElementById("copy-email");
copyBtn?.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(copyBtn.dataset.email);
        const original = copyBtn.textContent;
        copyBtn.textContent = "コピーしました ✓";
        setTimeout(() => (copyBtn.textContent = original), 1600);
    } catch {
        copyBtn.textContent = copyBtn.dataset.email;
    }
});

// ---------- クリックで墨が飛ぶ ----------
const SPLAT_PATHS = [
    "M50 14c12-6 26 0 30 10 4 9-3 16 3 25 5 8-1 19-11 21-9 2-14-5-24-3-10 2-20-2-22-12-2-9 6-14 5-24-1-9 9-16 19-17z",
    "M48 10c14-4 26 6 27 16 1 9-8 13-5 24 2 9-7 17-17 15-9-2-11-10-21-11-10-1-16-9-13-18 3-9 12-9 15-18 2-8 8-6 14-8z",
];

document.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const size = 34 + Math.random() * 46;
    const path = SPLAT_PATHS[Math.floor(Math.random() * SPLAT_PATHS.length)];
    const drop = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg"
    );
    drop.setAttribute("viewBox", "0 0 100 100");
    drop.classList.add("ink-drop");
    drop.style.width = `${size}px`;
    drop.style.height = `${size}px`;
    drop.style.left = `${e.clientX}px`;
    drop.style.top = `${e.clientY}px`;
    drop.innerHTML = `
        <path d="${path}"></path>
        <circle cx="${15 + Math.random() * 10}" cy="${20 + Math.random() * 15}" r="3"></circle>
        <circle cx="${75 + Math.random() * 15}" cy="${60 + Math.random() * 20}" r="2.4"></circle>
        <circle cx="${60 + Math.random() * 20}" cy="${10 + Math.random() * 10}" r="1.8"></circle>`;
    document.body.appendChild(drop);
    drop.addEventListener("animationend", () => drop.remove());
});

// ---------- ナビのスムーズフォーカス ----------
document.querySelectorAll("[data-nav]").forEach((link) => {
    link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        target.focus({ preventScroll: true });
        history.pushState(null, "", id);
    });
});

loadData();
