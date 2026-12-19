/* Renders the page from data.js — you normally don't need to edit this file. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Profile / hero ---------- */
  document.title = `${PROFILE.name} | ${PROFILE.title}`;
  $("#brandMark").textContent = PROFILE.initials;
  $("#brandName").textContent = PROFILE.shortName;
  $("#availability").textContent = PROFILE.availability;
  $("#heroName").textContent = PROFILE.shortName;
  $("#heroTitle").textContent = PROFILE.title;
  $("#heroTagline").textContent = PROFILE.tagline;
  $("#heroIntro").textContent = PROFILE.intro;
  $("#ctaWork").innerHTML = `View my games ${icon("arrow")}`;
  $("#ctaContact").innerHTML = `${icon("mail")} Contact me`;
  const resumeBtn = $("#ctaResume");
  if (PROFILE.resume) { resumeBtn.href = PROFILE.resume; resumeBtn.innerHTML = `${icon("download")} Resume`; }
  else resumeBtn.remove();
  $("#heroMeta").innerHTML = `
    <span>${icon("pin")}${esc(PROFILE.location)}</span>
    <span>${icon("star")}Unity · C# · Mobile</span>`;
  $("#footerText").textContent = `© ${new Date().getFullYear()} ${PROFILE.name}. Built with care.`;

  // Avatar: photo if it exists, otherwise initials
  ["#avatar", "#heroAvatar"].forEach((sel) => {
    const el = $(sel); if (!el) return;
    el.textContent = PROFILE.initials;
    if (PROFILE.photo) {
      const img = new Image();
      img.alt = PROFILE.name;
      img.onload = () => { el.textContent = ""; el.appendChild(img); };
      img.src = PROFILE.photo;
    }
  });
  if (PROFILE.cover) $("#heroCover").src = PROFILE.cover;
  $("#aboutLoc").textContent = PROFILE.location;

  /* ---------- Stats ---------- */
  $("#stats").innerHTML = STATS.map((s) => `
    <div class="stat reveal">
      <div class="stat-num"><span data-count="${s.value}">${s.value}</span>${esc(s.suffix)}</div>
      <div class="stat-label">${esc(s.label)}</div>
    </div>`).join("");

  /* ---------- 3D keyboard ---------- */
  const kb = $("#keyboard");
  const hint = $("#kbHint");
  const defaultHint = hint.textContent;
  kb.innerHTML = KEYBOARD.map((row) => `
    <div class="kb-row">${row.map((key) => `
      <button class="key ${key.accent ? "accent" : ""}" style="--w:${key.w || 1}" data-desc="${esc(key.d)}" data-name="${esc(key.k + (key.s || ""))}">
        <span>${esc(key.k)}${key.s ? `<small>${esc(key.s)}</small>` : ""}</span>
      </button>`).join("")}
    </div>`).join("");

  const showKey = (btn) => {
    kb.querySelectorAll(".key.pressed").forEach((k) => k !== btn && k.classList.remove("pressed"));
    hint.innerHTML = `<b>${btn.dataset.name}</b> — ${btn.dataset.desc}`;
  };
  kb.addEventListener("mouseover", (e) => { const b = e.target.closest(".key"); if (b) showKey(b); });
  kb.addEventListener("click", (e) => {
    const b = e.target.closest(".key"); if (!b) return;
    b.classList.add("pressed"); showKey(b);
    setTimeout(() => b.classList.remove("pressed"), 220);
  });
  kb.addEventListener("focusin", (e) => { const b = e.target.closest(".key"); if (b) showKey(b); });
  kb.addEventListener("mouseleave", () => { hint.textContent = defaultHint; });

  // Tilt the keyboard with the mouse
  const stage = $("#kbStage");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && window.matchMedia("(hover: hover)").matches) {
    stage.addEventListener("mousemove", (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      kb.style.transform = `rotateX(${48 - y * 14}deg) rotateZ(${-18 + x * 14}deg)`;
    });
    stage.addEventListener("mouseleave", () => { kb.style.transform = ""; });
  }
  // Idle demo: press random keys until the visitor interacts
  if (!reduce) {
    const keys = [...kb.querySelectorAll(".key")];
    let idle = setInterval(() => {
      const k = keys[Math.floor(Math.random() * keys.length)];
      k.classList.add("pressed"); setTimeout(() => k.classList.remove("pressed"), 260);
    }, 900);
    const stop = () => clearInterval(idle);
    stage.addEventListener("mouseenter", stop, { once: true });
    stage.addEventListener("touchstart", stop, { once: true, passive: true });
  }

  /* ---------- About & skills ---------- */
  $("#aboutText").innerHTML = ABOUT.map((p) => `<p class="reveal">${esc(p)}</p>`).join("");
  $("#skills").innerHTML = SKILLS.map((g) => `
    <div class="skill-card reveal">
      <h4>${icon(g.icon)}${esc(g.group)}</h4>
      <div class="tags">${g.items.map((i) => `<span class="tag">${esc(i)}</span>`).join("")}</div>
    </div>`).join("");

  /* ---------- Services ---------- */
  $("#servicesGrid").innerHTML = SERVICES.map((s) => `
    <div class="service reveal">
      <div class="ico-box">${icon(s.icon)}</div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
    </div>`).join("");

  /* ---------- Projects ---------- */
  const thumb = (p, big = false) => `
    <div class="thumb">
      <div class="art" style="--h:${p.hue ?? 200}">${icon(p.icon || "gamepad")}</div>
      ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" onerror="this.remove()">` : ""}
      ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
    </div>`;

  $("#filters").innerHTML = PROJECT_FILTERS.map((f, i) =>
    `<button class="filter ${i === 0 ? "active" : ""}" data-filter="${f.id}" role="tab">${esc(f.label)}</button>`).join("");

  $("#projectsGrid").innerHTML = PROJECTS.map((p, i) => `
    <button class="project reveal" data-index="${i}" data-tags="${p.tags.join(" ")}">
      ${thumb(p)}
      <div class="project-body">
        <span class="project-meta">${esc(p.meta)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <span class="project-more">View details ${icon("arrow")}</span>
      </div>
    </button>`).join("");

  $("#filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter"); if (!btn) return;
    document.querySelectorAll(".filter").forEach((f) => f.classList.toggle("active", f === btn));
    const id = btn.dataset.filter;
    document.querySelectorAll(".project").forEach((card) => {
      const show = id === "all" || card.dataset.tags.split(" ").includes(id);
      card.classList.toggle("hide", !show);
      if (show) card.classList.add("in");
    });
  });

  /* Modal */
  const modal = $("#modal");
  const openModal = (p) => {
    $("#modalBody").innerHTML = `
      ${thumb(p, true)}
      <div class="modal-content">
        <span class="project-meta">${esc(p.meta)}</span>
        <h3 id="modalTitle">${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <ul>${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
        <div class="modal-links">
          ${p.links.map((l) => `<a class="btn btn-primary btn-sm" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ${icon("external")}</a>`).join("")}
          <a class="btn btn-ghost btn-sm" href="#contact" data-close>Discuss a similar project</a>
        </div>
      </div>`;
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $(".modal-close").innerHTML = icon("close");
  };
  const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  $("#projectsGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".project"); if (card) openModal(PROJECTS[+card.dataset.index]);
  });
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* Studios */
  $("#studios").innerHTML = STUDIOS.map((s) => `
    <div class="studio reveal">
      <h4>${esc(s.name)}</h4>
      <div class="period">${esc(s.period)}</div>
      <ul>${s.games.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>
      ${s.url ? `<a class="studio-link" href="${esc(s.url)}" target="_blank" rel="noopener">See on Google Play ${icon("external")}</a>` : ""}
    </div>`).join("");

  /* ---------- Experience ---------- */
  $("#timeline").innerHTML = EXPERIENCE.map((x) => `
    <li class="t-item reveal">
      <span class="t-period">${esc(x.period)}</span>
      <h3>${esc(x.role)}</h3>
      <div class="t-company">${esc(x.company)}</div>
      <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </li>`).join("");
  $("#education").innerHTML = EDUCATION.map((e) => `
    <div class="edu-item reveal"><b>${esc(e.title)}</b><span>${esc(e.place)} · ${esc(e.period)}${e.note ? ` · ${esc(e.note)}` : ""}</span></div>`).join("");

  /* ---------- Testimonials ---------- */
  $("#testimonialsGrid").innerHTML = TESTIMONIALS.map((t) => `
    <figure class="testimonial reveal">
      <span class="qmark">“</span>
      <blockquote>“${esc(t.quote)}”</blockquote>
      <figcaption class="who"><b>${esc(t.name)}</b><span>${esc(t.role)}</span></figcaption>
    </figure>`).join("");

  /* ---------- Contact ---------- */
  const links = [];
  if (PROFILE.email) links.push({ ic: "mail", t: "Email", s: PROFILE.email, u: `mailto:${PROFILE.email}?subject=Game%20project%20inquiry` });
  if (PROFILE.linkedin) links.push({ ic: "linkedin", t: "LinkedIn", s: "Connect or message me", u: PROFILE.linkedin });
  if (PROFILE.whatsapp) links.push({ ic: "whatsapp", t: "WhatsApp", s: "Chat with me", u: `https://wa.me/${PROFILE.whatsapp}` });
  if (PROFILE.phone) links.push({ ic: "phone", t: "Phone", s: PROFILE.phone, u: `tel:${PROFILE.phone.replace(/\s/g, "")}` });
  if (PROFILE.github) links.push({ ic: "github", t: "GitHub", s: PROFILE.github.replace(/^https?:\/\//, ""), u: PROFILE.github });
  if (PROFILE.resume) links.push({ ic: "download", t: "Resume", s: "Download PDF", u: PROFILE.resume });
  $("#contactLinks").innerHTML = links.map((l) => `
    <a class="contact-link" href="${esc(l.u)}" ${l.u.startsWith("http") || l.ic === "download" ? 'target="_blank" rel="noopener"' : ""}>
      ${icon(l.ic)}<div><b>${esc(l.t)}</b><span>${esc(l.s)}</span></div>
    </a>`).join("");

  /* ---------- Nav ---------- */
  const nav = $("#nav");
  const toggle = $("#navToggle");
  toggle.innerHTML = icon("menu");
  toggle.addEventListener("click", () => $("#navLinks").classList.toggle("open"));
  $("#navLinks").addEventListener("click", () => $("#navLinks").classList.remove("open"));
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const sections = [...document.querySelectorAll("main section[id]")];
  const navAs = [...document.querySelectorAll(".nav-links a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) navAs.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  /* ---------- Reveal + counters ---------- */
  const countUp = (el) => {
    const end = +el.dataset.count; const t0 = performance.now(); const dur = 1400;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      en.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 60}ms`; io.observe(el); });
})();
