(function () {
  "use strict";

  const STORAGE_THEME_KEY = "sqlkh-color-scheme";
  const STORAGE_PROGRESS_KEY = "sqlkh-completed-lessons";

  const parts = Array.isArray(window.SQL_COURSE_PARTS) ? window.SQL_COURSE_PARTS : [];
  const allLessons = [];
  const lessonById = new Map();

  for (const part of parts) {
    for (const lesson of part.lessons) {
      const enriched = { ...lesson, partId: part.id, partNumber: part.partNumber, partTitle: part.title };
      allLessons.push(enriched);
      lessonById.set(lesson.id, enriched);
    }
  }

  // DOM References
  const viewRoot = document.getElementById("view-root");
  const mainContent = document.getElementById("main-content");
  const tocTree = document.getElementById("toc-tree");
  const tocFilterInput = document.getElementById("toc-filter-input");
  const tocHomeLink = document.getElementById("toc-home-link");
  const toggleAllPartsBtn = document.getElementById("toggle-all-parts-btn");
  const resetProgressBtn = document.getElementById("reset-progress-btn");
  const headerProgressText = document.getElementById("header-progress-text");
  const headerProgressBar = document.getElementById("header-progress-bar");
  const otpNav = document.getElementById("otp-nav");
  const otpAside = document.getElementById("on-this-page-aside");
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const readingProgress = document.getElementById("reading-progress");

  // Mobile sidebar controls
  const sidebarNav = document.getElementById("sidebar-nav");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const closeSidebarBtn = document.getElementById("close-sidebar-btn");

  // Search modal controls
  const openSearchBtn = document.getElementById("open-search-btn");
  const searchDialog = document.getElementById("search-dialog");
  const globalSearchInput = document.getElementById("global-search-input");
  const globalSearchResults = document.getElementById("global-search-results");
  const searchResultCount = document.getElementById("search-result-count");

  let activeObserver = null;
  let currentLessonId = null;

  // ---------- Storage Helpers ----------
  function loadCompletedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveCompletedSet(set) {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify([...set]));
    } catch (_) {}
  }

  const completedLessons = loadCompletedSet();

  // ---------- HTML Escaping ----------
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- Theme Toggle (Modern Web Guidance two-state override) ----------
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

  function getSystemScheme() {
    return darkMedia.matches ? "dark" : "light";
  }

  function getStoredScheme() {
    try {
      const v = localStorage.getItem(STORAGE_THEME_KEY);
      return v === "light" || v === "dark" ? v : null;
    } catch (_) {
      return null;
    }
  }

  function applyColorScheme(stored) {
    if (colorSchemeMeta) {
      colorSchemeMeta.content = stored || "light dark";
    }
  }

  themeToggleBtn.addEventListener("click", () => {
    const systemScheme = getSystemScheme();
    const currentRendered = getStoredScheme() || systemScheme;
    const target = currentRendered === "dark" ? "light" : "dark";

    if (target === systemScheme) {
      try {
        localStorage.removeItem(STORAGE_THEME_KEY);
      } catch (_) {}
      applyColorScheme(null);
    } else {
      try {
        localStorage.setItem(STORAGE_THEME_KEY, target);
      } catch (_) {}
      applyColorScheme(target);
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_THEME_KEY) {
      applyColorScheme(getStoredScheme());
    }
  });

  // ---------- Scroll Progress Fallback (when CSS scroll-timeline is unsupported) ----------
  if (!CSS.supports("animation-timeline", "scroll()")) {
    const updateFallbackProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      readingProgress.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener("scroll", updateFallbackProgress, { passive: true });
    window.addEventListener("resize", updateFallbackProgress, { passive: true });
    updateFallbackProgress();
  }

  // ---------- Mobile Sidebar Drawer ----------
  function openMobileSidebar() {
    sidebarNav.classList.add("is-open");
    sidebarBackdrop.hidden = false;
    mobileMenuBtn.setAttribute("aria-expanded", "true");
    closeSidebarBtn.focus();
  }

  function closeMobileSidebar() {
    if (!sidebarNav.classList.contains("is-open")) return;
    sidebarNav.classList.remove("is-open");
    sidebarBackdrop.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  mobileMenuBtn.addEventListener("click", openMobileSidebar);
  closeSidebarBtn.addEventListener("click", closeMobileSidebar);
  sidebarBackdrop.addEventListener("click", closeMobileSidebar);

  // ---------- Progress UI ----------
  function updateProgressUI() {
    const total = allLessons.length;
    const done = [...completedLessons].filter((id) => lessonById.has(id)).length;
    headerProgressText.textContent = `${done} / ${total} មេរៀន`;
    headerProgressBar.max = total;
    headerProgressBar.value = done;
  }

  // ---------- Sidebar Table of Contents ----------
  function renderSidebarTOC(filterText = "") {
    const q = filterText.trim().toLowerCase();
    const frag = document.createDocumentFragment();
    let visibleCount = 0;

    for (const part of parts) {
      const matchingLessons = part.lessons.filter((lesson) => {
        if (!q) return true;
        return (
          lesson.title.toLowerCase().includes(q) ||
          lesson.shortTitle.toLowerCase().includes(q) ||
          lesson.summary.toLowerCase().includes(q) ||
          String(lesson.number) === q
        );
      });

      if (matchingLessons.length === 0) continue;
      visibleCount += matchingLessons.length;

      const details = document.createElement("details");
      details.className = "toc-part";
      details.open = true;

      const summary = document.createElement("summary");
      summary.textContent = `${part.partNumber}៖ ${part.title}`;
      details.appendChild(summary);

      const ul = document.createElement("ul");
      ul.className = "toc-lesson-list";

      for (const lesson of matchingLessons) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#lesson/${lesson.id}`;
        a.className = "toc-lesson-link";
        if (currentLessonId === lesson.id) {
          a.setAttribute("aria-current", "page");
        }

        const isDone = completedLessons.has(lesson.id);
        a.innerHTML = `
          <span class="toc-lesson-num">${String(lesson.number).padStart(2, "0")}</span>
          <span>${esc(lesson.shortTitle)}</span>
          ${
            isDone
              ? '<span class="toc-lesson-status" aria-label="បានបញ្ចប់" title="បានបញ្ចប់">✓</span>'
              : ""
          }
        `;
        a.addEventListener("click", () => closeMobileSidebar());
        li.appendChild(a);
        ul.appendChild(li);
      }

      details.appendChild(ul);
      frag.appendChild(details);
    }

    tocTree.innerHTML = "";
    if (visibleCount === 0) {
      const empty = document.createElement("p");
      empty.className = "search-empty";
      empty.textContent = "មិនមានមេរៀនត្រូវនឹងពាក្យច្រោះនេះទេ។";
      tocTree.appendChild(empty);
    } else {
      tocTree.appendChild(frag);
    }

    syncToggleAllButton();
  }

  function syncToggleAllButton() {
    const items = tocTree.querySelectorAll("details.toc-part");
    if (items.length === 0) return;
    const allOpen = Array.prototype.every.call(items, (d) => d.open);
    toggleAllPartsBtn.setAttribute("aria-expanded", String(allOpen));
    toggleAllPartsBtn.textContent = allOpen ? "បង្រួមទាំងអស់" : "ពង្រីកទាំងអស់";
  }

  toggleAllPartsBtn.addEventListener("click", () => {
    const shouldExpand = toggleAllPartsBtn.getAttribute("aria-expanded") !== "true";
    for (const d of tocTree.querySelectorAll("details.toc-part")) {
      d.open = shouldExpand;
    }
    syncToggleAllButton();
  });

  tocTree.addEventListener(
    "toggle",
    (e) => {
      if (e.target.matches("details.toc-part")) {
        syncToggleAllButton();
      }
    },
    { capture: true }
  );

  tocFilterInput.addEventListener("input", () => {
    renderSidebarTOC(tocFilterInput.value);
  });

  resetProgressBtn.addEventListener("click", () => {
    if (completedLessons.size === 0) return;
    completedLessons.clear();
    saveCompletedSet(completedLessons);
    updateProgressUI();
    renderSidebarTOC(tocFilterInput.value);
    renderCurrentRoute(false);
  });

  // ---------- Block Renderers ----------
  let codeCounter = 0;
  let tableCounter = 0;

  function renderBlock(block) {
    switch (block.type) {
      case "p":
        return `<p>${block.html}</p>`;

      case "h3":
        return `<h3>${esc(block.text)}</h3>`;

      case "ul":
        return `<ul>${block.items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

      case "ol":
        return `<ol>${block.items.map((item) => `<li>${item}</li>`).join("")}</ol>`;

      case "code": {
        codeCounter += 1;
        const captionId = `code-cap-${codeCounter}`;
        const highlighted = window.SQLKH_HIGHLIGHT
          ? window.SQLKH_HIGHLIGHT(block.code, block.lang)
          : esc(block.code);
        return `
          <figure class="code-figure">
            <div class="code-figure-header">
              <figcaption class="code-caption" id="${captionId}">${esc(block.caption || "ឧទាហរណ៍ T-SQL")}</figcaption>
              <div class="code-lang-actions">
                <span class="code-lang-badge" lang="en">${esc(block.lang || "T-SQL")}</span>
                <button type="button" class="copy-code-btn" data-copy-target="${captionId}">
                  <span>ចម្លងកូដ</span>
                </button>
              </div>
            </div>
            <pre class="code-pre" role="region" aria-labelledby="${captionId}" tabindex="0" lang="en"><code data-raw-code="${esc(block.code)}">${highlighted}</code></pre>
          </figure>
        `;
      }

      case "table": {
        tableCounter += 1;
        const capId = `tbl-cap-${tableCounter}`;
        const headersHtml = block.headers.map((h) => `<th scope="col">${h}</th>`).join("");
        const rowsHtml = block.rows
          .map((row) => {
            const cells = row
              .map((cell, idx) => {
                const label = esc(stripTags(block.headers[idx] || ""));
                if (idx === 0) {
                  return `<th scope="row">${cell}</th>`;
                }
                return `<td data-label="${label}">${cell}</td>`;
              })
              .join("");
            return `<tr>${cells}</tr>`;
          })
          .join("");
        const stackClass = block.headers.length <= 4 ? "is-stackable" : "";
        return `
          <div class="table-wrapper" tabindex="0" role="region" aria-labelledby="${capId}">
            <table class="data-table ${stackClass}">
              <caption id="${capId}">${esc(block.caption || "តារាងទិន្នន័យ")}</caption>
              <thead><tr>${headersHtml}</tr></thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        `;
      }

      case "callout": {
        const variant = block.variant || "note";
        return `
          <div class="callout callout-${esc(variant)}">
            <div class="callout-title">${esc(block.title || "កំណត់ចំណាំ")}</div>
            ${block.html}
          </div>
        `;
      }

      case "diagram":
        return `
          <figure class="diagram-figure">
            ${block.svg}
            <figcaption>${esc(block.caption || "")}</figcaption>
          </figure>
        `;

      default:
        return "";
    }
  }

  function stripTags(html) {
    return String(html).replace(/<[^>]*>/g, "");
  }

  // ---------- Home / Complete Curriculum Page ----------
  function renderHome() {
    currentLessonId = null;
    tocHomeLink.setAttribute("aria-current", "page");
    document.title = "មេរៀន Microsoft SQL Server ពេញលេញជាភាសាខ្មែរ | SQL Server Khmer Guide";

    // Determine next recommended lesson
    const nextUnfinished = allLessons.find((l) => !completedLessons.has(l.id)) || allLessons[0];
    const hasProgress = completedLessons.size > 0;
    const primaryCtaLabel = hasProgress
      ? `បន្តមេរៀនទី ${nextUnfinished.number}៖ ${nextUnfinished.shortTitle}`
      : "ចាប់ផ្តើមមេរៀនទី ១ ឥឡូវនេះ";

    const partsHtml = parts
      .map((part) => {
        const tilesHtml = part.lessons
          .map((lesson) => {
            const isDone = completedLessons.has(lesson.id);
            return `
              <a href="#lesson/${lesson.id}" class="lesson-tile">
                <div class="lesson-tile-top">
                  <span>មេរៀនទី ${lesson.number} • ${esc(lesson.duration)}</span>
                  ${isDone ? '<span class="done-pill">✓ បានបញ្ចប់</span>' : `<span>${esc(lesson.level)}</span>`}
                </div>
                <div class="lesson-tile-title">${esc(lesson.shortTitle)}</div>
                <div class="lesson-tile-summary">${esc(lesson.summary)}</div>
              </a>
            `;
          })
          .join("");

        return `
          <section class="part-card" id="${esc(part.id)}">
            <div class="part-card-header">
              <span class="part-badge">${esc(part.partNumber)}</span>
              <span class="footer-meta">${part.lessons.length} មេរៀន</span>
            </div>
            <h3 class="part-card-title">${esc(part.title)}</h3>
            <p class="part-card-desc">${esc(part.description)}</p>
            <div class="part-lessons-grid">${tilesHtml}</div>
          </section>
        `;
      })
      .join("");

    viewRoot.innerHTML = `
      <section class="hero-banner">
        <div class="hero-eyebrow">វគ្គសិក្សា T-SQL &amp; Database Engineering ពេញលេញ</div>
        <h1 class="hero-title">មេរៀន Microsoft SQL Server ពេញលេញ និងលម្អិតជាភាសាខ្មែរ</h1>
        <p class="hero-lead">
          សិក្សាពីមូលដ្ឋានគ្រឹះ RDBMS, ការដំឡើងលើ Windows និង <strong>Docker / Docker Compose</strong>, ការគាំទ្រអក្សរខ្មែរ Unicode (<code lang="en">NVARCHAR</code>), ការសរសេរ Query កម្រិតខ្ពស់,
          <strong>Window Functions</strong>, Stored Procedures, Triggers, Transactions, Performance Tuning, Security, Backup &amp; Restore រហូតដល់គម្រោង POS ជាក់ស្តែង។
        </p>
        <div class="hero-actions">
          <a href="#lesson/${nextUnfinished.id}" class="btn btn-primary">${esc(primaryCtaLabel)}</a>
          <button type="button" class="btn btn-secondary" id="hero-open-search-btn">ស្វែងរកពាក្យបញ្ជា SQL (Ctrl+K)</button>
        </div>
        <div class="hero-stats">
          <div class="stat-item">
            <strong>${parts.length} ផ្នែកធំៗ</strong>
            <span>រៀបចំតាមលំដាប់ពីងាយទៅលំបាក</span>
          </div>
          <div class="stat-item">
            <strong>${allLessons.length} មេរៀនលម្អិត</strong>
            <span>គ្របដណ្តប់ Developer &amp; DBA</span>
          </div>
          <div class="stat-item">
            <strong>DB គំរូ ShopKH</strong>
            <span>កូដ T-SQL អាចចម្លងរត់បានភ្លាមៗ</span>
          </div>
          <div class="stat-item">
            <strong>${completedLessons.size} / ${allLessons.length}</strong>
            <span>វឌ្ឍនភាពដែលអ្នកបានបញ្ចប់</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="full-toc-heading">
        <h2 id="full-toc-heading" class="curriculum-section-title">មាតិកាមេរៀនពេញលេញ (Complete Table of Contents)</h2>
        <p class="curriculum-section-desc">ចុចលើមេរៀនណាមួយខាងក្រោម ឬប្រើមាតិកាខាងឆ្វេង ដើម្បីចាប់ផ្តើមអាន និងសាកល្បងកូដ។</p>
        <div class="curriculum-grid">
          ${partsHtml}
        </div>
      </section>
    `;

    const heroSearchBtn = document.getElementById("hero-open-search-btn");
    if (heroSearchBtn) {
      heroSearchBtn.addEventListener("click", openSearchDialog);
    }

    // Update Right On-This-Page TOC with Parts
    renderOnThisPage(
      parts.map((p) => ({ id: p.id, text: `${p.partNumber}៖ ${p.title}` }))
    );

    renderSidebarTOC(tocFilterInput.value);
  }

  // ---------- Lesson Article Page ----------
  function renderLesson(lessonId) {
    const lesson = lessonById.get(lessonId);
    if (!lesson) {
      renderHome();
      return;
    }

    currentLessonId = lesson.id;
    tocHomeLink.removeAttribute("aria-current");
    document.title = `${lesson.title} | MS SQL Server ជាភាសាខ្មែរ`;

    const index = allLessons.findIndex((l) => l.id === lesson.id);
    const prevLesson = index > 0 ? allLessons[index - 1] : null;
    const nextLesson = index < allLessons.length - 1 ? allLessons[index + 1] : null;
    const isCompleted = completedLessons.has(lesson.id);

    const sectionsHtml = lesson.sections
      .map((sec) => {
        const blocksHtml = sec.blocks.map(renderBlock).join("");
        return `
          <section class="lesson-section" id="${esc(sec.id)}">
            <h2>${esc(sec.heading)}</h2>
            ${blocksHtml}
          </section>
        `;
      })
      .join("");

    const quizHtml =
      Array.isArray(lesson.quiz) && lesson.quiz.length > 0
        ? `
          <section class="quiz-card" id="lesson-quiz" aria-labelledby="quiz-heading">
            <div class="quiz-header">
              <h2 id="quiz-heading">សំណួរសាកល្បងចំណេះដឹង (Knowledge Check)</h2>
              <p>ជ្រើសរើសចម្លើយដែលត្រឹមត្រូវបំផុតដើម្បីពិនិត្យការយល់ដឹងរបស់អ្នក៖</p>
            </div>
            ${lesson.quiz
              .map((q, qIdx) => {
                const letters = ["A", "B", "C", "D"];
                const optsHtml = q.options
                  .map(
                    (opt, oIdx) => `
                      <button
                        type="button"
                        class="quiz-option-btn"
                        data-quiz-idx="${qIdx}"
                        data-opt-idx="${oIdx}"
                      >
                        <span class="quiz-letter" lang="en">${letters[oIdx] || oIdx + 1}</span>
                        <span>${esc(opt)}</span>
                      </button>
                    `
                  )
                  .join("");
                return `
                  <div class="quiz-question-block" data-quiz-block="${qIdx}">
                    <p class="quiz-prompt">${qIdx + 1}. ${esc(q.question)}</p>
                    <div class="quiz-options">${optsHtml}</div>
                    <div class="quiz-feedback" id="quiz-fb-${qIdx}" hidden></div>
                  </div>
                `;
              })
              .join("")}
          </section>
        `
        : "";

    viewRoot.innerHTML = `
      <article class="lesson-article">
        <header class="lesson-header">
          <nav class="breadcrumb" aria-label="ទីតាំងមេរៀន">
            <a href="#home">ទំព័រដើម</a>
            <span aria-hidden="true">›</span>
            <span>${esc(lesson.partNumber)}៖ ${esc(lesson.partTitle)}</span>
          </nav>
          <h1 class="lesson-title">${esc(lesson.title)}</h1>
          <p class="lesson-lead">${esc(lesson.summary)}</p>
          <div class="lesson-meta-bar">
            <span class="level-tag">${esc(lesson.level)}</span>
            <span>រយៈពេលអានប្រហែល៖ ${esc(lesson.duration)}</span>
            <span>មេរៀនទី ${lesson.number} ក្នុងចំណោម ${allLessons.length}</span>
          </div>
        </header>

        <section class="objectives-box" aria-labelledby="objectives-heading">
          <h2 id="objectives-heading">គោលបំណងសិក្សាក្នុងមេរៀននេះ</h2>
          <ul>
            ${lesson.objectives.map((obj) => `<li>${esc(obj)}</li>`).join("")}
          </ul>
        </section>

        ${sectionsHtml}

        ${quizHtml}

        <div class="lesson-completion-bar">
          <div>
            <strong>${isCompleted ? "អ្នកបានបញ្ចប់មេរៀននេះរួចហើយ!" : "អានចប់មេរៀននេះហើយមែនទេ?"}</strong>
            <div class="footer-meta">ចុចសម្គាល់ដើម្បីតាមដានវឌ្ឍនភាពសិក្សារបស់អ្នក។</div>
          </div>
          <button
            type="button"
            id="toggle-complete-btn"
            class="btn ${isCompleted ? "btn-success" : "btn-primary"}"
          >
            ${isCompleted ? "✓ បានបញ្ចប់មេរៀននេះ (ចុចដើម្បីដក)" : "សម្គាល់ថាបានបញ្ចប់មេរៀននេះ"}
          </button>
        </div>

        <nav class="lesson-nav-pager" aria-label="ប្តូរទៅមេរៀនមុន ឬបន្ទាប់">
          ${
            prevLesson
              ? `<a href="#lesson/${prevLesson.id}" class="pager-link is-prev">
                  <small>← មេរៀនមុន</small>
                  <strong>${esc(prevLesson.title)}</strong>
                </a>`
              : ""
          }
          ${
            nextLesson
              ? `<a href="#lesson/${nextLesson.id}" class="pager-link is-next">
                  <small>មេរៀនបន្ទាប់ →</small>
                  <strong>${esc(nextLesson.title)}</strong>
                </a>`
              : ""
          }
        </nav>
      </article>
    `;

    // Bind Copy Buttons
    viewRoot.querySelectorAll(".copy-code-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleCopyCode(btn));
    });

    // Bind Quiz Buttons
    if (Array.isArray(lesson.quiz)) {
      viewRoot.querySelectorAll(".quiz-option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qIdx = Number(btn.dataset.quizIdx);
          const oIdx = Number(btn.dataset.optIdx);
          const q = lesson.quiz[qIdx];
          if (!q) return;

          const block = viewRoot.querySelector(`[data-quiz-block="${qIdx}"]`);
          const fb = document.getElementById(`quiz-fb-${qIdx}`);
          const allOpts = block.querySelectorAll(".quiz-option-btn");

          allOpts.forEach((b, idx) => {
            b.classList.remove("is-correct", "is-wrong");
            if (idx === q.answerIndex) {
              b.classList.add("is-correct");
            } else if (idx === oIdx && oIdx !== q.answerIndex) {
              b.classList.add("is-wrong");
            }
          });

          const isRight = oIdx === q.answerIndex;
          fb.hidden = false;
          fb.className = `quiz-feedback ${isRight ? "is-correct" : "is-wrong"}`;
          fb.innerHTML = `<strong>${isRight ? "ត្រឹមត្រូវ!" : "មិនទាន់ត្រូវទេ!"}</strong> ${esc(q.explanation)}`;
        });
      });
    }

    // Bind Mark Complete (update in-place to preserve quiz state)
    const completeBtn = document.getElementById("toggle-complete-btn");
    if (completeBtn) {
      completeBtn.addEventListener("click", () => {
        const nowCompleted = !completedLessons.has(lesson.id);
        if (nowCompleted) {
          completedLessons.add(lesson.id);
        } else {
          completedLessons.delete(lesson.id);
        }
        saveCompletedSet(completedLessons);
        updateProgressUI();
        renderSidebarTOC(tocFilterInput.value);

        completeBtn.className = `btn ${nowCompleted ? "btn-success" : "btn-primary"}`;
        completeBtn.textContent = nowCompleted
          ? "✓ បានបញ្ចប់មេរៀននេះ (ចុចដើម្បីដក)"
          : "សម្គាល់ថាបានបញ្ចប់មេរៀននេះ";
        const barTitle = completeBtn.closest(".lesson-completion-bar")?.querySelector("strong");
        if (barTitle) {
          barTitle.textContent = nowCompleted
            ? "អ្នកបានបញ្ចប់មេរៀននេះរួចហើយ!"
            : "អានចប់មេរៀននេះហើយមែនទេ?";
        }
      });
    }

    // Build Right "On This Page" navigation
    const otpItems = lesson.sections.map((s) => ({ id: s.id, text: s.heading }));
    if (lesson.quiz && lesson.quiz.length > 0) {
      otpItems.push({ id: "lesson-quiz", text: "សំណួរសាកល្បងចំណេះដឹង" });
    }
    renderOnThisPage(otpItems);
    renderSidebarTOC(tocFilterInput.value);
  }

  // ---------- Copy Code Helper ----------
  async function handleCopyCode(btn) {
    const figure = btn.closest(".code-figure");
    const codeEl = figure ? figure.querySelector("code") : null;
    if (!codeEl) return;
    const raw = codeEl.textContent || "";

    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(raw);
        copied = true;
      }
    } catch (_) {}

    if (!copied) {
      const ta = document.createElement("textarea");
      ta.value = raw;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        copied = true;
      } catch (_) {}
      document.body.removeChild(ta);
    }

    if (copied) {
      const label = btn.querySelector("span");
      btn.classList.add("is-copied");
      if (label) label.textContent = "បានចម្លង ✓";
      setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = "ចម្លងកូដ";
      }, 1800);
    }
  }

  // ---------- On This Page Scrollspy ----------
  function renderOnThisPage(items) {
    if (activeObserver) {
      activeObserver.disconnect();
      activeObserver = null;
    }

    if (!items || items.length === 0) {
      otpAside.hidden = true;
      otpNav.innerHTML = "";
      return;
    }

    otpAside.hidden = false;
    otpNav.innerHTML = `
      <ul class="otp-list">
        ${items
          .map(
            (item) =>
              `<li><a class="otp-link" href="#${esc(item.id)}" data-target-id="${esc(item.id)}">${esc(item.text)}</a></li>`
          )
          .join("")}
      </ul>
    `;

    otpNav.querySelectorAll(".otp-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById(link.dataset.targetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    const linksById = new Map();
    otpNav.querySelectorAll(".otp-link").forEach((l) => linksById.set(l.dataset.targetId, l));

    const firstLink = otpNav.querySelector(".otp-link");
    if (firstLink) firstLink.classList.add("is-active");

    if ("IntersectionObserver" in window) {
      activeObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              otpNav.querySelectorAll(".otp-link.is-active").forEach((el) => el.classList.remove("is-active"));
              const active = linksById.get(entry.target.id);
              if (active) active.classList.add("is-active");
            }
          }
        },
        { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
      );

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el) activeObserver.observe(el);
      }
    }
  }

  // ---------- Global Full-Text Search (<dialog>) ----------
  const searchIndex = [];
  for (const lesson of allLessons) {
    searchIndex.push({
      lessonId: lesson.id,
      partLabel: `${lesson.partNumber} • មេរៀនទី ${lesson.number}`,
      title: lesson.title,
      snippet: lesson.summary,
      haystack: `${lesson.title} ${lesson.shortTitle} ${lesson.summary} ${lesson.objectives.join(" ")}`.toLowerCase()
    });

    for (const sec of lesson.sections) {
      const plainText = sec.blocks
        .map((b) => {
          if (b.html) return stripTags(b.html);
          if (b.code) return b.code;
          if (b.items) return b.items.map(stripTags).join(" ");
          if (b.rows) return b.rows.flat().map(stripTags).join(" ");
          return b.text || b.caption || "";
        })
        .join(" ");

      searchIndex.push({
        lessonId: lesson.id,
        sectionId: sec.id,
        partLabel: `មេរៀនទី ${lesson.number} › ${lesson.shortTitle}`,
        title: sec.heading,
        snippet: plainText.slice(0, 150).trim() + (plainText.length > 150 ? "..." : ""),
        haystack: `${sec.heading} ${plainText}`.toLowerCase()
      });
    }
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    let matches;
    if (!q) {
      matches = searchIndex.filter((item) => !item.sectionId).slice(0, 8);
    } else {
      const terms = q.split(/\s+/).filter(Boolean);
      matches = searchIndex.filter((item) => terms.every((t) => item.haystack.includes(t))).slice(0, 24);
    }

    searchResultCount.textContent = q ? `រកឃើញ ${matches.length} លទ្ធផល` : `មេរៀនសរុប ${allLessons.length}`;

    if (matches.length === 0) {
      globalSearchResults.innerHTML = `<div class="search-empty">រកមិនឃើញលទ្ធផលសម្រាប់ «${esc(query)}» ទេ។ សូមសាកល្បងពាក្យគន្លឹះផ្សេង ឧ. JOIN, Index, NVARCHAR, Backup។</div>`;
      return;
    }

    globalSearchResults.innerHTML = matches
      .map(
        (m) => `
          <a
            href="#lesson/${esc(m.lessonId)}"
            class="search-result-item"
            data-lesson-id="${esc(m.lessonId)}"
            data-section-id="${esc(m.sectionId || "")}"
          >
            <span class="result-part">${esc(m.partLabel)}</span>
            <span class="result-title">${esc(m.title)}</span>
            <span class="result-snippet">${esc(m.snippet)}</span>
          </a>
        `
      )
      .join("");

    globalSearchResults.querySelectorAll(".search-result-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const lid = item.dataset.lessonId;
        const sid = item.dataset.sectionId;
        searchDialog.close();
        window.location.hash = `#lesson/${lid}`;
        if (sid) {
          setTimeout(() => {
            const target = document.getElementById(sid);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 80);
        }
      });
    });
  }

  function openSearchDialog() {
    if (!searchDialog.open) {
      searchDialog.showModal();
    }
    globalSearchInput.value = "";
    renderSearchResults("");
    globalSearchInput.focus();
  }

  openSearchBtn.addEventListener("click", openSearchDialog);
  globalSearchInput.addEventListener("input", () => renderSearchResults(globalSearchInput.value));

  // Keyboard shortcuts: Ctrl+K / Cmd+K or "/"
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchDialog();
    } else if (e.key === "Escape") {
      closeMobileSidebar();
    }
  });

  // ---------- Hash Router ----------
  function renderCurrentRoute(scrollToTop = true) {
    const hash = window.location.hash || "#home";
    if (hash.startsWith("#lesson/")) {
      const lessonId = decodeURIComponent(hash.slice("#lesson/".length));
      renderLesson(lessonId);
    } else {
      renderHome();
    }

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "instant" });
      mainContent.focus({ preventScroll: true });
    }
  }

  window.addEventListener("hashchange", () => renderCurrentRoute(true));

  // ---------- Boot ----------
  updateProgressUI();
  renderCurrentRoute(false);
})();
