/* Portafolio editorial — interacción, canvas de nodos, mini-visuales y drawer */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const ICONS = {
    github:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    external:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    arrowRight:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    sun:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
  };

  /* Mini-visuales SVG propios (cero dependencias externas) */
  function buildProjectVisual(id) {
    if (id === "tesis-causal-dl") {
      return `
        <div class="project-visual" aria-hidden="true">
          <div class="visual-label-row">
            <span>Efecto causal · WLS Bloque B</span>
            <span>N = 19.741</span>
          </div>
          <svg viewBox="0 0 360 66" fill="none">
            <rect x="0" y="4" width="248" height="7" rx="3.5" fill="var(--accent)" opacity="0.95"/>
            <rect x="0" y="16" width="174" height="7" rx="3.5" fill="var(--accent)" opacity="0.78"/>
            <rect x="0" y="28" width="122" height="7" rx="3.5" fill="var(--accent)" opacity="0.62"/>
            <rect x="0" y="40" width="98" height="7" rx="3.5" fill="var(--accent)" opacity="0.46"/>
            <rect x="0" y="52" width="42" height="7" rx="3.5" fill="var(--accent)" opacity="0.3"/>
            <g stroke="var(--accent)" stroke-width="1.2" opacity="0.5">
              <line x1="286" y1="14" x2="332" y2="10"/>
              <line x1="286" y1="14" x2="306" y2="38"/>
              <line x1="332" y1="10" x2="346" y2="36"/>
              <line x1="306" y1="38" x2="346" y2="36"/>
              <line x1="306" y1="38" x2="328" y2="58"/>
              <line x1="346" y1="36" x2="328" y2="58"/>
            </g>
            <circle cx="286" cy="14" r="3.5" fill="var(--accent)"/>
            <circle cx="332" cy="10" r="3.5" fill="var(--accent)" opacity="0.8"/>
            <circle cx="306" cy="38" r="5" fill="var(--accent)"/>
            <circle cx="346" cy="36" r="3" fill="var(--accent)" opacity="0.7"/>
            <circle cx="328" cy="58" r="3.5" fill="var(--accent)" opacity="0.85"/>
          </svg>
        </div>`;
    }
    if (id === "bi-multiarea-etl") {
      return `
        <div class="project-visual" aria-hidden="true">
          <div class="visual-label-row">
            <span>Tendencia mensual · Demo sintética</span>
            <span class="visual-live-pill"><span class="pulse-dot"></span>En vivo</span>
          </div>
          <svg viewBox="0 0 360 66" fill="none">
            <defs>
              <linearGradient id="biAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.28"/>
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <line x1="0" y1="58" x2="360" y2="58" stroke="var(--border-strong)" stroke-width="1"/>
            <line x1="0" y1="32" x2="360" y2="32" stroke="var(--border)" stroke-dasharray="3 4"/>
            <path d="M12 46 L94 38 L176 26 L258 33 L344 10 L344 58 L12 58 Z" fill="url(#biAreaGrad)"/>
            <polyline points="12,46 94,38 176,26 258,33 344,10" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="12" cy="46" r="3.5" fill="var(--surface-elevated)" stroke="var(--accent)" stroke-width="2"/>
            <circle cx="94" cy="38" r="3.5" fill="var(--surface-elevated)" stroke="var(--accent)" stroke-width="2"/>
            <circle cx="176" cy="26" r="3.5" fill="var(--surface-elevated)" stroke="var(--accent)" stroke-width="2"/>
            <circle cx="258" cy="33" r="3.5" fill="var(--surface-elevated)" stroke="var(--accent)" stroke-width="2"/>
            <circle cx="344" cy="10" r="4.5" fill="var(--accent)"/>
          </svg>
        </div>`;
    }
    if (id === "rl-p2p-arbitrage") {
      return `
        <div class="project-visual" aria-hidden="true">
          <div class="visual-label-row">
            <span>Q-Learning vs. óptimo Bellman</span>
            <span>MDP · ε-greedy</span>
          </div>
          <svg viewBox="0 0 360 66" fill="none">
            <line x1="0" y1="18" x2="360" y2="18" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.7"/>
            <path d="M8 58 C 48 45, 92 31, 152 26 C 212 21, 280 19.5, 352 19" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M8 58 Q 34 50 58 47 T 110 36 T 165 29 T 230 24 T 295 21 T 352 20" stroke="var(--accent)" stroke-width="1.2" opacity="0.38"/>
            <circle cx="352" cy="19" r="4" fill="var(--accent)"/>
            <text x="352" y="10" text-anchor="end" fill="var(--text-muted)" font-size="8.5" font-family="monospace">óptimo Bellman</text>
          </svg>
        </div>`;
    }
    return `
      <div class="project-visual" aria-hidden="true">
        <div class="visual-label-row">
          <span>Flujo fail-closed · SQLite</span>
          <span>SHA1 · E.164</span>
        </div>
        <svg viewBox="0 0 360 66" fill="none">
          <g stroke="var(--accent)" stroke-width="1.5" opacity="0.65">
            <line x1="68" y1="33" x2="96" y2="33"/>
            <line x1="164" y1="33" x2="192" y2="33"/>
            <line x1="260" y1="33" x2="288" y2="33"/>
          </g>
          <rect x="4" y="16" width="64" height="34" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <rect x="96" y="16" width="68" height="34" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)"/>
          <rect x="192" y="16" width="68" height="34" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <rect x="288" y="16" width="68" height="34" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)"/>
          <text x="36" y="36" text-anchor="middle" fill="var(--text)" font-size="9" font-family="monospace" font-weight="600">Excel</text>
          <text x="130" y="36" text-anchor="middle" fill="var(--accent)" font-size="9" font-family="monospace" font-weight="700">E.164</text>
          <text x="226" y="36" text-anchor="middle" fill="var(--text)" font-size="9" font-family="monospace" font-weight="600">SQLite</text>
          <text x="322" y="36" text-anchor="middle" fill="var(--accent)" font-size="9" font-family="monospace" font-weight="700">Dry-run</text>
        </svg>
      </div>`;
  }

  let activeCategory = "all";
  let activeChart = null;
  let toastTimer = null;

  function el(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /* ---------------------- Canvas interactivo de nodos ---------------------- */
  const canvasControllers = [];

  function initAmbientCanvas(canvasId, nodeCount) {
    const canvas = el(canvasId);
    if (!canvas) return;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };
    let rafId = null;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) {
        for (let i = 0; i < nodeCount; i++) {
          nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.36,
            vy: (Math.random() - 0.5) * 0.36,
            r: 1.4 + Math.random() * 1.9
          });
        }
      }
    }

    function draw() {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const nodeRgb = isDark ? "96, 165, 250" : "37, 99, 235";
      const lineAlphaMax = isDark ? 0.22 : 0.14;
      const nodeAlpha = isDark ? 0.48 : 0.32;
      const linkDist = 135;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        // Leve atracción/conexión con el cursor
        const mdx = mouse.x - n.x;
        const mdy = mouse.y - n.y;
        const md = Math.hypot(mdx, mdy);
        if (md < 165) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${nodeRgb}, ${(1 - md / 165) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${nodeRgb}, ${(1 - d / linkDist) * lineAlphaMax})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${nodeRgb}, ${nodeAlpha})`;
        ctx.fill();
      }

      if (!prefersReduced && !document.hidden) {
        rafId = requestAnimationFrame(draw);
      }
    }

    const parent = canvas.parentElement;
    parent.addEventListener("mousemove", (e) => {
      const rect = parent.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    parent.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    window.addEventListener("resize", () => {
      resize();
      if (prefersReduced) draw();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !prefersReduced && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });

    resize();
    draw();
    canvasControllers.push({ redraw: draw });
  }

  /* ---------------------- Tema claro / oscuro ---------------------- */
  function getTheme() {
    const saved = localStorage.getItem("portfolio_theme");
    return saved === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_theme", theme);
    const btn = el("theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute("aria-label", theme === "dark" ? "Activar modo claro" : "Activar modo oscuro");
    }
    if (activeChart) {
      const currentId = el("drawer-panel").dataset.projectId;
      const proj = DATA.projects.find((p) => p.id === currentId);
      if (proj && proj.chart) renderDrawerChart(proj.chart);
    }
  }

  /* ---------------------- Renderizado ---------------------- */
  function renderKpis() {
    const wrap = el("kpi-grid");
    if (!wrap) return;
    wrap.innerHTML = DATA.kpis
      .map(
        (k) => `
      <div class="kpi-item">
        <div class="kpi-value">${escapeHtml(k.value)}</div>
        <div class="kpi-label">${escapeHtml(k.label)}</div>
        <div class="kpi-detail">${escapeHtml(k.detail)}</div>
      </div>`
      )
      .join("");
  }

  function renderSkills() {
    const wrap = el("skills-grid");
    if (!wrap) return;
    wrap.innerHTML = DATA.skills
      .map(
        (group) => `
      <div class="skill-card">
        <h3>${escapeHtml(group.category)}</h3>
        <p class="skill-card-sub">${escapeHtml(group.subtitle)}</p>
        <div class="pill-list">
          ${group.items.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  function renderFilters() {
    const wrap = el("filter-bar");
    if (!wrap) return;
    wrap.innerHTML = DATA.categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? DATA.projects.length
            : DATA.projects.filter((p) => p.cat === cat.id).length;
        const activeClass = cat.id === activeCategory ? " active" : "";
        return `<button type="button" class="filter-btn${activeClass}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.label)} (${count})</button>`;
      })
      .join("");

    wrap.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const wrap = el("projects-grid");
    if (!wrap) return;
    const filtered =
      activeCategory === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.cat === activeCategory);

    wrap.innerHTML = filtered
      .map(
        (p) => `
      <article class="project-card">
        ${buildProjectVisual(p.id)}
        <div class="project-card-top">
          <div class="project-badges">
            <span class="cat-tag">${escapeHtml(p.catLabel)}</span>
            ${p.badge ? `<span class="accent-badge">${escapeHtml(p.badge)}</span>` : ""}
          </div>
          <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="Ver repositorio en GitHub de ${escapeHtml(p.title)}">
            ${ICONS.github}
          </a>
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="project-desc">${escapeHtml(p.shortDesc)}</p>
        <div class="signals-box">
          <div class="signals-title">Aspectos clave</div>
          <ul class="signals-list">
            ${p.signals.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ul>
        </div>
        <div class="project-footer">
          <div class="pill-list">
            ${p.stack.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-actions">
            <button type="button" class="case-btn" data-open-project="${escapeHtml(p.id)}">
              Ver caso de estudio ${ICONS.arrowRight}
            </button>
            ${
              p.demoUrl
                ? `<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer" class="inline-link">Demo en vivo ${ICONS.external}</a>`
                : `<a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="inline-link">Código fuente ${ICONS.external}</a>`
            }
          </div>
        </div>
      </article>`
      )
      .join("");

    // Spotlight interactivo en hover para tarjetas de proyecto
    wrap.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });

    wrap.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => openDrawer(btn.dataset.openProject));
    });
  }

  function renderExperience() {
    const wrap = el("exp-list");
    if (!wrap) return;
    wrap.innerHTML = DATA.experience
      .map(
        (exp) => `
      <article class="exp-card">
        <div class="exp-top">
          <div>
            <h3 class="exp-company">${escapeHtml(exp.company)}</h3>
            <div class="exp-role">${escapeHtml(exp.role)}</div>
          </div>
          <div class="exp-meta">${escapeHtml(exp.period)} &nbsp;·&nbsp; ${escapeHtml(exp.location)}</div>
        </div>
        <div class="exp-bullets">
          ${exp.highlights
            .map(
              (h) => `
            <div class="exp-bullet">
              <span class="exp-bullet-tag">${escapeHtml(h.tag)}</span>
              <p>${escapeHtml(h.text)}</p>
            </div>`
            )
            .join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderEducation() {
    const edu = DATA.education;
    const eduWrap = el("edu-card");
    if (eduWrap) {
      eduWrap.innerHTML = `
        <div class="exp-top" style="margin-bottom: 10px;">
          <div>
            <h3 class="exp-company">${escapeHtml(edu.institution)}</h3>
            <div class="exp-role">${escapeHtml(edu.degree)}</div>
          </div>
          <div class="exp-meta">${escapeHtml(edu.period)} &nbsp;·&nbsp; ${escapeHtml(edu.location)}</div>
        </div>
        <span class="accent-badge">${escapeHtml(edu.status)}</span>
        <ul class="edu-list">
          ${edu.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>`;
    }

    const langWrap = el("lang-card");
    if (langWrap) {
      langWrap.innerHTML = `
        <h3 class="exp-company" style="margin-bottom: 4px;">Idiomas</h3>
        <p class="skill-card-sub" style="margin-bottom: 0;">Competencia comunicativa</p>
        <div class="lang-list">
          ${edu.languages
            .map(
              (l) => `
            <div class="lang-item">
              <span class="lang-name">${escapeHtml(l.name)}</span>
              <span class="lang-level">${escapeHtml(l.level)}</span>
            </div>`
            )
            .join("")}
        </div>`;
    }
  }

  /* ---------------------- Drawer Caso de Estudio ---------------------- */
  function renderDrawerChart(chartCfg) {
    const canvas = el("drawer-chart-canvas");
    if (!canvas || typeof window.Chart === "undefined") return;
    if (activeChart) { activeChart.destroy(); activeChart = null; }

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const textColor = isDark ? "#cbd5e1" : "#334155";
    const gridColor = isDark ? "rgba(148,163,184,0.16)" : "rgba(15,23,42,0.08)";
    const accent = isDark ? "#60a5fa" : "#2563eb";
    const negColor = "#dc2626";
    const isBar = chartCfg.type === "bar";

    activeChart = new window.Chart(canvas.getContext("2d"), {
      type: chartCfg.type,
      data: {
        labels: chartCfg.labels,
        datasets: [{
          label: chartCfg.title,
          data: chartCfg.values,
          backgroundColor: isBar ? chartCfg.values.map((v) => (v < 0 ? negColor : accent)) : (isDark ? "rgba(96,165,250,0.18)" : "rgba(37,99,235,0.14)"),
          borderColor: isBar ? chartCfg.values.map((v) => (v < 0 ? negColor : accent)) : accent,
          borderWidth: 2,
          borderRadius: isBar ? 5 : 0,
          tension: 0.3,
          fill: !isBar,
          pointRadius: isBar ? 0 : 4,
          pointBackgroundColor: accent
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: isBar ? "y" : "x",
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => `${isBar ? ctx.parsed.x : ctx.parsed.y}${chartCfg.unit || ""}`
            }
          }
        },
        scales: {
          x: { ticks: { color: textColor, font: { size: 11 } }, grid: { color: gridColor } },
          y: { ticks: { color: textColor, font: { size: 11 } }, grid: { color: isBar ? "transparent" : gridColor }, beginAtZero: !isBar }
        }
      }
    });
  }

  function openDrawer(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p) return;
    const panel = el("drawer-panel");
    const backdrop = el("drawer-backdrop");
    panel.dataset.projectId = p.id;

    el("drawer-meta").innerHTML = `
      <div class="project-badges">
        <span class="cat-tag">${escapeHtml(p.catLabel)}</span>
        ${p.badge ? `<span class="accent-badge">${escapeHtml(p.badge)}</span>` : ""}
      </div>
      <h3 class="drawer-title" id="drawer-title">${escapeHtml(p.title)}</h3>
      <div class="drawer-context">${escapeHtml(p.context)} &nbsp;·&nbsp; ${escapeHtml(p.year)}</div>`;

    let visualBlock = "";
    if (p.chart) {
      visualBlock = `
        <div class="drawer-section">
          <h4>Resultados &amp; Visualización</h4>
          <div class="chart-box">
            <div class="chart-title">${escapeHtml(p.chart.title)}</div>
            <div class="chart-canvas-wrap"><canvas id="drawer-chart-canvas"></canvas></div>
            <p class="chart-caption">${escapeHtml(p.chart.caption)}</p>
          </div>
        </div>`;
    } else if (p.pipeline) {
      visualBlock = `
        <div class="drawer-section">
          <h4>Arquitectura del Pipeline</h4>
          <div class="pipeline-steps">
            ${p.pipeline.map((st) => `
              <div class="pipeline-step">
                <div class="pipeline-step-num">Paso ${escapeHtml(st.step)}</div>
                <div class="pipeline-step-title">${escapeHtml(st.title)}</div>
                <div class="pipeline-step-desc">${escapeHtml(st.desc)}</div>
              </div>`).join("")}
          </div>
        </div>`;
    }

    el("drawer-body").innerHTML = `
      <div class="drawer-ctas">
        ${p.demoUrl ? `<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Abrir dashboard en vivo ${ICONS.external}</a>` : ""}
        <a href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn ${p.demoUrl ? "btn-secondary" : "btn-primary"}">${ICONS.github} Ver repositorio en GitHub</a>
      </div>
      ${visualBlock}
      <div class="drawer-section"><h4>Problema de negocio</h4><p>${escapeHtml(p.problem)}</p></div>
      <div class="drawer-section"><h4>Arquitectura y enfoque técnico</h4><p>${escapeHtml(p.architecture)}</p></div>
      <div class="drawer-section"><h4>Resultados e impacto</h4><p>${escapeHtml(p.results)}</p></div>
      <div class="drawer-section"><h4>Stack utilizado</h4><div class="pill-list">${p.stack.map((t) => `<span class="pill">${escapeHtml(t)}</span>`).join("")}</div></div>`;

    panel.classList.add("open");
    backdrop.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (p.chart) setTimeout(() => renderDrawerChart(p.chart), 40);
  }

  function closeDrawer() {
    const panel = el("drawer-panel");
    const backdrop = el("drawer-backdrop");
    panel.classList.remove("open");
    backdrop.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (activeChart) { activeChart.destroy(); activeChart = null; }
  }

  /* ---------------------- Scroll Progress & Reveal ---------------------- */
  function setupScrollEffects() {
    const bar = el("scroll-progress");
    function updateBar() {
      if (!bar) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      bar.style.width = `${pct}%`;
    }
    window.addEventListener("scroll", updateBar, { passive: true });
    updateBar();

    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((node) => obs.observe(node));
    } else {
      reveals.forEach((node) => node.classList.add("visible"));
    }
  }

  function showToast(msg) {
    const t = el("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function setupInteractions() {
    const themeBtn = el("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }

    const mobileBtn = el("mobile-menu-btn");
    const mobileDrawer = el("mobile-drawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = mobileDrawer.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", String(isOpen));
      });
      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileDrawer.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    const closeBtn = el("drawer-close");
    const backdrop = el("drawer-backdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        if (mobileDrawer && mobileDrawer.classList.contains("open")) {
          mobileDrawer.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
        }
      }
    });

    const copyBtn = el("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(DATA.profile.email);
          showToast("Correo copiado: " + DATA.profile.email);
        } catch (_err) {
          showToast(DATA.profile.email);
        }
      });
    }
  }

  function init() {
    applyTheme(getTheme());
    renderKpis();
    renderSkills();
    renderFilters();
    renderProjects();
    renderExperience();
    renderEducation();
    setupInteractions();
    setupScrollEffects();
    initAmbientCanvas("hero-canvas", 48);
    initAmbientCanvas("contact-canvas", 26);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
