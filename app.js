(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const ICONS = {
    code: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    server: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
    smartphone: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    palette: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    layout: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
    megaphone: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>'
  };

  /* --------------------------------------------------------------------------
     1. 96-Frame Smooth Scroll-Driven Canvas Animation
     -------------------------------------------------------------------------- */
  const FRAME_COUNT = 96;
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const preloader = document.getElementById("preloader");
  const preloaderFill = document.getElementById("preloader-fill");

  const frames = new Array(FRAME_COUNT);
  let loadedCount = 0;
  let targetFrame = 0;
  let currentFrame = 0;
  let lastDrawnKey = "";
  let lastTime = performance.now();
  let preloaderClosed = false;
  let cachedVW = window.innerWidth;
  let cachedVH = window.innerHeight;
  let cachedRect = null;

  const frameSrc = (index) =>
    `./ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;

  function closePreloader() {
    if (preloaderClosed || !preloader) return;
    preloaderClosed = true;
    if (preloaderFill) preloaderFill.style.width = "100%";
    setTimeout(() => preloader.classList.add("hidden"), 200);
  }

  function computeDrawRect(img) {
    const w = img.width || img.naturalWidth;
    const h = img.height || img.naturalHeight;
    if (!w || !h) return null;
    const imgAspect = w / h;
    const viewAspect = cachedVW / cachedVH;

    // Use cover framing so portrait/small phone screens are filled with the subject
    if (viewAspect > imgAspect) {
      const drawW = cachedVW;
      const drawH = cachedVW / imgAspect;
      return { x: 0, y: (cachedVH - drawH) * 0.28, w: drawW, h: drawH };
    }
    const drawH = cachedVH;
    const drawW = cachedVH * imgAspect;
    return { x: (cachedVW - drawW) * 0.5, y: 0, w: drawW, h: drawH };
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    cachedVW = window.innerWidth;
    cachedVH = window.innerHeight;
    canvas.width = Math.round(cachedVW * dpr);
    canvas.height = Math.round(cachedVH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cachedRect = null;
    lastDrawnKey = "";
  }

  function getDrawable(index) {
    const img = frames[index];
    if (img && img.complete && img.naturalWidth > 0) return img;
    return null;
  }

  function drawFrameSource(src, alpha = 1) {
    if (!src) return;
    if (!cachedRect) cachedRect = computeDrawRect(src);
    if (!cachedRect) return;
    ctx.globalAlpha = alpha;
    ctx.drawImage(src, cachedRect.x, cachedRect.y, cachedRect.w, cachedRect.h);
  }

  function renderFrame(position, allowBlend = true) {
    const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, position));
    const baseIndex = Math.floor(clamped);
    const nextIndex = Math.min(FRAME_COUNT - 1, baseIndex + 1);
    const frac = allowBlend ? clamped - baseIndex : 0;

    const key = `${baseIndex}:${frac.toFixed(2)}:${loadedCount}`;
    if (key === lastDrawnKey) return;
    lastDrawnKey = key;

    const baseSrc = getDrawable(baseIndex);
    const nextSrc = getDrawable(nextIndex);

    ctx.globalAlpha = 1;
    ctx.fillStyle = "#060709";
    ctx.fillRect(0, 0, cachedVW, cachedVH);

    if (baseSrc) {
      drawFrameSource(baseSrc, 1);
      if (frac > 0.02 && nextIndex !== baseIndex && nextSrc) {
        drawFrameSource(nextSrc, frac);
      }
    } else {
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const prev = getDrawable(baseIndex - offset);
        if (prev) {
          drawFrameSource(prev, 1);
          break;
        }
        const next = getDrawable(baseIndex + offset);
        if (next) {
          drawFrameSource(next, 1);
          break;
        }
      }
    }

    ctx.globalAlpha = 1;
  }

  function updateScrollState() {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    const clampedProgress = Math.max(0, Math.min(1, progress));
    targetFrame = clampedProgress * (FRAME_COUNT - 1);

    const progressBar = document.getElementById("scroll-progress");
    if (progressBar) progressBar.style.width = `${clampedProgress * 100}%`;

    const header = document.getElementById("site-header");
    if (header) header.classList.toggle("scrolled", window.scrollY > 30);

    const backTop = document.getElementById("back-to-top");
    if (backTop) backTop.classList.toggle("visible", window.scrollY > 450);
  }

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    const damping = 1 - Math.exp(-5.5 * dt);
    const diff = targetFrame - currentFrame;

    if (Math.abs(diff) < 0.001) {
      currentFrame = targetFrame;
    } else {
      currentFrame += diff * damping;
    }

    renderFrame(currentFrame, Math.abs(diff) < 1.5);
    requestAnimationFrame(tick);
  }

  // Load frames in small concurrent batches to avoid browser memory/GPU spikes
  let nextToLoad = 0;
  const CONCURRENCY = 6;

  function loadNextFrame() {
    if (nextToLoad >= FRAME_COUNT) return;
    const i = nextToLoad++;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      loadedCount++;
      if (preloaderFill && !preloaderClosed) {
        preloaderFill.style.width = `${Math.min(100, Math.round((loadedCount / 12) * 100))}%`;
      }
      if (i === 0) {
        lastDrawnKey = "";
        renderFrame(currentFrame, false);
        closePreloader();
      }
      loadNextFrame();
    };
    img.onerror = () => {
      if (i === 0) closePreloader();
      loadNextFrame();
    };
    img.src = frameSrc(i);
    frames[i] = img;
  }

  for (let c = 0; c < CONCURRENCY; c++) {
    loadNextFrame();
  }

  setTimeout(closePreloader, 1500);

  /* --------------------------------------------------------------------------
     2. Render Dynamic Sections from PORTFOLIO_DATA
     -------------------------------------------------------------------------- */
  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;

    grid.innerHTML = DATA.skills
      .map((skill) => {
        const meterWidth =
          typeof skill.proficiency === "number" ? `${skill.proficiency}%` : "100%";
        const meterLabel =
          typeof skill.proficiency === "number"
            ? `<span style="font-size:0.78rem;color:var(--gold-soft);margin-left:auto;">${skill.proficiency}%</span>`
            : "";

        return `
          <article class="glass-card reveal">
            <div class="skill-card-head">
              <div class="icon-box">${ICONS[skill.icon] || ICONS.code}</div>
              <h3>${skill.category}</h3>
              ${meterLabel}
            </div>
            <div class="skill-tags">
              ${skill.items.map((item) => `<span class="skill-tag">${item}</span>`).join("")}
            </div>
            <div class="skill-meter" title="${
              typeof skill.proficiency === "number"
                ? `${skill.proficiency}%`
                : "Configurable proficiency indicator"
            }">
              <div class="skill-meter-fill" style="--meter-width:${meterWidth};"></div>
            </div>
          </article>
        `;
      })
      .join("");

    const marquee = document.getElementById("skills-marquee");
    if (marquee) {
      const allTags = DATA.skills.flatMap((s) => s.items);
      const mid = Math.ceil(allTags.length / 2);
      const row1Html = allTags
        .slice(0, mid)
        .map((t) => `<span class="marquee-pill">${t}</span>`)
        .join("");
      const row2Html = allTags
        .slice(mid)
        .map((t) => `<span class="marquee-pill">${t}</span>`)
        .join("");

      marquee.innerHTML = `
        <div class="marquee-stack">
          <div class="marquee-track">${row1Html}${row1Html}</div>
          <div class="marquee-track marquee-track--ltr">${row2Html}${row2Html}</div>
        </div>
      `;
    }
  }

  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid) return;

    grid.innerHTML = DATA.services
      .map(
        (srv, idx) => `
        <article class="glass-card service-card reveal" data-service-idx="${idx}">
          <div>
            <div class="skill-card-head">
              <div class="icon-box">${ICONS[srv.icon] || ICONS.globe}</div>
              <h3>${srv.title}</h3>
            </div>
            <p>${srv.description}</p>
            <ul class="deliverables-list">
              ${srv.deliverables.map((d) => `<li>${d}</li>`).join("")}
            </ul>
            <div class="service-extra">${srv.details}</div>
          </div>
          <div class="service-actions">
            <button type="button" class="btn btn-secondary btn-sm js-learn-more">Learn More</button>
            <a href="#contact" class="btn btn-primary btn-sm js-service-contact" data-subject="${srv.title}">Contact Me</a>
          </div>
        </article>
      `
      )
      .join("");

    grid.addEventListener("click", (e) => {
      const learnBtn = e.target.closest(".js-learn-more");
      if (learnBtn) {
        const card = learnBtn.closest(".service-card");
        const expanded = card.classList.toggle("expanded");
        learnBtn.textContent = expanded ? "Show Less" : "Learn More";
      }

      const contactBtn = e.target.closest(".js-service-contact");
      if (contactBtn) {
        const subjectInput = document.getElementById("contact-subject");
        if (subjectInput) {
          subjectInput.value = `Inquiry: ${contactBtn.getAttribute("data-subject")}`;
        }
      }
    });
  }

  function renderProjects(filter = "All Projects") {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const list =
      filter === "All Projects"
        ? DATA.projects
        : DATA.projects.filter(
            (p) => p.category === filter || (p.filterTags && p.filterTags.includes(filter))
          );

    if (!list.length) {
      grid.innerHTML = `
        <div class="glass-card" style="grid-column:1/-1;text-align:center;">
          <p style="color:var(--text-secondary);">No projects added under "${filter}" yet. Add entries in <code>js/data.js</code>.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list
      .map(
        (proj) => `
        <article class="glass-card project-card">
          ${
            proj.liveUrl
              ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-thumb" title="Open ${proj.name} live">
                  <span class="project-status">${proj.status}</span>
                  <div>
                    <div class="project-thumb-cat">${proj.category}</div>
                    <h3 class="project-thumb-title">${proj.name} &nearr;</h3>
                  </div>
                </a>`
              : `<div class="project-thumb">
                  <span class="project-status">${proj.status}</span>
                  <div>
                    <div class="project-thumb-cat">${proj.category}</div>
                    <h3 class="project-thumb-title">${proj.name}</h3>
                  </div>
                </div>`
          }
          <div class="project-body">
            <p>${proj.shortDescription}</p>
            <div class="project-tech">
              ${proj.technologies.map((t) => `<span>${t}</span>`).join("")}
            </div>
            <div class="project-footer">
              <button type="button" class="btn btn-primary btn-sm js-open-project" data-id="${proj.id}">
                View Details
              </button>
              <div style="display:flex;gap:0.5rem;">
                ${
                  proj.liveUrl
                    ? `<a class="btn btn-secondary btn-sm" href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer">Live Demo &nearr;</a>`
                    : ""
                }
                ${
                  proj.sourceUrl
                    ? `<a class="btn btn-secondary btn-sm" href="${proj.sourceUrl}" target="_blank" rel="noopener">Source</a>`
                    : ""
                }
              </div>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function setupProjectModal() {
    const modal = document.getElementById("project-modal");
    const modalContent = document.getElementById("modal-body");
    const closeBtn = document.getElementById("modal-close");
    if (!modal || !modalContent) return;

    function openModal(projectId) {
      const proj = DATA.projects.find((p) => p.id === projectId);
      if (!proj) return;

      modalContent.innerHTML = `
        <span class="eyebrow" style="margin-bottom:0.75rem;">${proj.category} &bull; ${proj.status}</span>
        <h2 class="section-title" style="font-size:2rem;margin-bottom:0.75rem;">${proj.name}</h2>
        <p style="color:var(--text-secondary);">${proj.shortDescription}</p>

        <div class="modal-section">
          <h4>Problem Solved</h4>
          <p style="color:var(--text-secondary);font-size:0.95rem;">${proj.problemSolved}</p>
        </div>

        ${
          proj.role
            ? `<div class="modal-section">
                <h4>My Role</h4>
                <p style="color:var(--text-secondary);font-size:0.95rem;">${proj.role}</p>
              </div>`
            : ""
        }

        ${
          proj.vision
            ? `<div class="modal-section">
                <h4>Vision</h4>
                <p style="color:var(--text-secondary);font-size:0.95rem;">${proj.vision}</p>
              </div>`
            : ""
        }

        <div class="modal-section">
          <h4>Key Features</h4>
          <ul class="deliverables-list">
            ${proj.features.map((f) => `<li>${f}</li>`).join("")}
          </ul>
        </div>

        <div class="modal-section">
          <h4>Technologies</h4>
          <div class="project-tech">
            ${proj.technologies.map((t) => `<span>${t}</span>`).join("")}
          </div>
        </div>

        <div class="btn-row" style="margin-top:1.75rem;">
          ${
            proj.liveUrl
              ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Live Demo</a>`
              : `<span class="btn btn-secondary btn-sm" style="opacity:0.75;cursor:default;">Live Demo Link Pending</span>`
          }
          ${
            proj.sourceUrl
              ? `<a href="${proj.sourceUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Source Code</a>`
              : ""
          }
        </div>
      `;

      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".js-open-project");
      if (trigger) openModal(trigger.getAttribute("data-id"));
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  function renderExperience() {
    const grid = document.getElementById("experience-grid");
    if (!grid) return;

    grid.innerHTML = DATA.experience
      .map(
        (exp) => `
        <article class="glass-card reveal">
          <div class="timeline-period">${exp.type} &bull; ${exp.period}</div>
          <h3 class="timeline-title" style="margin:0.5rem 0;">${exp.title}</h3>
          <p class="timeline-desc">${exp.description}</p>
        </article>
      `
      )
      .join("");
  }

  function renderReviews() {
    const grid = document.getElementById("reviews-grid");
    if (!grid) return;

    grid.className = "marquee-wrap";
    const renderCard = (rev) => {
      const initials =
        rev.initials ||
        rev.name
          .split(" ")
          .slice(0, 2)
          .map((w) => w[0])
          .join("")
          .toUpperCase();

      return `
        <article class="glass-card review-slide-card">
          <div class="review-header">
            <div class="avatar-circle">${initials}</div>
            <div>
              <h3 style="font-size:1rem;font-weight:700;">${rev.name}</h3>
              <div class="review-role">${rev.role}</div>
            </div>
          </div>
          <p style="font-size:0.93rem;color:var(--text-secondary);">"${rev.quote}"</p>
        </article>
      `;
    };

    const mid = Math.ceil(DATA.reviews.length / 2);
    const row1Html = DATA.reviews.slice(0, mid).map(renderCard).join("");
    const row2Html = DATA.reviews.slice(mid).map(renderCard).join("");

    grid.innerHTML = `
      <div class="marquee-stack">
        <div class="marquee-track marquee-track--reviews">${row1Html}${row1Html}</div>
        <div class="marquee-track marquee-track--reviews marquee-track--ltr">${row2Html}${row2Html}</div>
      </div>
    `;
  }

  function renderFaq() {
    const list = document.getElementById("faq-list");
    if (!list) return;

    list.innerHTML = DATA.faq
      .map(
        (item, idx) => `
        <div class="glass-card faq-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
            <span>${item.question}</span>
            <span class="faq-icon">+</span>
          </button>
          <div class="faq-answer">${item.answer}</div>
        </div>
      `
      )
      .join("");

    list.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-trigger");
      if (!btn) return;
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* --------------------------------------------------------------------------
     3. Contact Form (Real Configurable Submission)
     -------------------------------------------------------------------------- */
  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit");
    if (!form || !statusBox || !submitBtn) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusBox.className = "form-status";
      statusBox.textContent = "";

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !subject || !message) {
        statusBox.className = "form-status error";
        statusBox.textContent = "Please fill in all fields before sending.";
        return;
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        statusBox.className = "form-status error";
        statusBox.textContent = "Please enter a valid email address.";
        return;
      }

      const endpoint = DATA.siteConfig.contactEndpoint;
      if (!endpoint) {
        statusBox.className = "form-status error";
        statusBox.textContent =
          "Form endpoint is not configured yet. Set siteConfig.contactEndpoint in js/data.js (e.g., Formspree or Web3Forms) or contact directly via WhatsApp / email.";
        return;
      }

      const mailtoHref = `mailto:${DATA.siteConfig.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

      if (window.location.protocol === "file:") {
        statusBox.className = "form-status error";
        statusBox.innerHTML = `Form endpoint requires HTTPS (your live GitHub Pages site). <a href="${mailtoHref}" style="color:var(--gold);text-decoration:underline;">Send via Email App instead &rarr;</a>`;
        return;
      }

      submitBtn.disabled = true;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Sending...";

      try {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("_subject", subject);
        formData.append("subject", subject);
        formData.append("message", message);

        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            Accept: "application/json"
          },
          body: formData
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === "false" || data.success === false) {
          throw new Error(data.message || `HTTP ${res.status}`);
        }

        statusBox.className = "form-status success";
        statusBox.textContent = "Thank you! Your message has been sent successfully.";
        form.reset();
      } catch (err) {
        statusBox.className = "form-status error";
        statusBox.innerHTML = `Unable to send via web form right now. <a href="${mailtoHref}" style="color:var(--gold);text-decoration:underline;">Send via Email App &rarr;</a> or chat on WhatsApp.`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. Navigation, Filters, Animations & Desktop Cursor Glow
     -------------------------------------------------------------------------- */
  function setupFilters() {
    const filterBar = document.getElementById("project-filters");
    if (!filterBar) return;

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.getAttribute("data-filter"));
    });
  }

  function setupMobileDrawer() {
    const openBtn = document.getElementById("mobile-menu-btn");
    const closeBtn = document.getElementById("mobile-drawer-close");
    const drawer = document.getElementById("mobile-drawer");
    if (!openBtn || !drawer) return;

    const close = () => drawer.classList.remove("open");
    openBtn.addEventListener("click", () => drawer.classList.add("open"));
    if (closeBtn) closeBtn.addEventListener("click", close);
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  }

  function setupObservers() {
    // Reveal elements on scroll
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

    // Active section highlight (header nav, mobile drawer, and side progress dots)
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link, .section-dot");
    const sectionObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("data-section") === id);
            });
          }
        });
      },
      { threshold: 0.35 }
    );
    document.querySelectorAll("main section[id]").forEach((s) => sectionObs.observe(s));

    // Animated statistics counters
    const statEls = document.querySelectorAll("[data-count]");
    const statObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-count"), 10);
          const suffix = el.getAttribute("data-suffix") || "";
          const start = performance.now();
          const duration = 2400;

          const step = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          statObs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    statEls.forEach((el) => statObs.observe(el));
  }

  function setupCursorGlow() {
    const glow = document.getElementById("cursor-glow");
    if (window.matchMedia("(hover: none)").matches) return;

    if (glow) {
      window.addEventListener(
        "mousemove",
        (e) => {
          glow.style.opacity = "1";
          glow.style.left = `${e.clientX}px`;
          glow.style.top = `${e.clientY}px`;
        },
        { passive: true }
      );
    }

    // Track cursor position inside service and project cards for subtle sheen
    document.addEventListener(
      "pointermove",
      (e) => {
        const card = e.target.closest(".service-card, .project-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      },
      { passive: true }
    );
  }

  // Initialize
  renderSkills();
  renderServices();
  renderProjects("All Projects");
  renderExperience();
  renderReviews();
  renderFaq();
  setupFilters();
  setupProjectModal();
  setupContactForm();
  setupMobileDrawer();
  setupObservers();
  setupCursorGlow();

  const backTopBtn = document.getElementById("back-to-top");
  if (backTopBtn) {
    backTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const footerTopBtn = document.getElementById("footer-back-top");
  if (footerTopBtn) {
    footerTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = DATA.siteConfig.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard!`);
      } catch {
        showToast(email);
      }
    });
  }

  resizeCanvas();
  updateScrollState();
  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", () => {
    resizeCanvas();
    updateScrollState();
  });

  requestAnimationFrame(tick);
})();

