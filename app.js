(function () {
  const SKILLS = window.SKILLS, ROLES = window.ROLES, PROOFS = window.PROOFS;
  const NS = "http://www.w3.org/2000/svg";
  const ROLE_COLORS = { abyat: "#7dd3fc", kac: "#c4b5fd", ba: "#f9a8d4", cva: "#86efac", learn: "#fdba74" };
  const roleById = Object.fromEntries(ROLES.map(r => [r.id, r]));
  const skillById = Object.fromEntries(SKILLS.map(s => [s.id, s]));

  const svg = document.getElementById("constellation");
  const tip = document.getElementById("tip");
  const panel = document.getElementById("panel");
  const state = { skill: null, role: "all" };
  const phone = window.matchMedia("(max-width: 600px)");
  let W, H, CX, CY, links = [];

  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  // Wide screens get a landscape sky; phones get a tall one so stars and labels stay readable.
  function buildSky() {
    const tall = phone.matches;
    W = tall ? 640 : 1000; H = tall ? 860 : 720; CX = W / 2; CY = H / 2;
    const RX = tall ? 215 : 360, RY = tall ? 340 : 255;
    svg.setAttribute("viewBox", tall ? `-50 -20 ${W + 100} ${H + 40}` : `-60 -10 ${W + 120} ${H + 20}`);
    svg.innerHTML = "";
    links = [];

    SKILLS.forEach((s, i) => {
      const a = (i / SKILLS.length) * Math.PI * 2 - Math.PI / 2;
      s.x = CX + Math.cos(a) * RX;
      s.y = CY + Math.sin(a) * RY;
    });

    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    PROOFS.forEach((p, i) => {
      const pts = p.skills.map(id => skillById[id]);
      let bx = pts.reduce((t, s) => t + s.x, 0) / pts.length;
      let by = pts.reduce((t, s) => t + s.y, 0) / pts.length;
      const pull = pts.length === 1 ? 0.28 : 0.18;
      bx += (CX - bx) * pull; by += (CY - by) * pull;
      p.bx = bx; p.by = by;
      p.x = bx + (rand() - 0.5) * 60; p.y = by + (rand() - 0.5) * 60;
      p.i = i;
    });

    const gap = tall ? 52 : 58, skillGap = tall ? 70 : 80;
    for (let it = 0; it < 220; it++) {
      PROOFS.forEach(p => {
        let fx = (p.bx - p.x) * 0.02, fy = (p.by - p.y) * 0.02;
        PROOFS.forEach(q => {
          if (q === p) return;
          const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy) || 0.01;
          if (d < gap) { fx += (dx / d) * (gap - d) * 0.25; fy += (dy / d) * (gap - d) * 0.25; }
        });
        SKILLS.forEach(s => {
          const dx = p.x - s.x, dy = p.y - (s.y + 10), d = Math.hypot(dx, dy) || 0.01;
          if (d < skillGap) { fx += (dx / d) * (skillGap - d) * 0.3; fy += (dy / d) * (skillGap - d) * 0.3; }
        });
        p.x = Math.min(W - 30, Math.max(30, p.x + fx));
        p.y = Math.min(H - 30, Math.max(30, p.y + fy));
      });
    }

    const defs = el("defs", {}, svg);
    defs.innerHTML = '<filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
    const gLinks = el("g", {}, svg), gProofs = el("g", {}, svg), gSkills = el("g", {}, svg);

    PROOFS.forEach(p => p.skills.forEach(id => {
      const s = skillById[id];
      const line = el("line", { class: "link", x1: p.x, y1: p.y, x2: s.x, y2: s.y }, gLinks);
      links.push({ line, proof: p, skill: id });
    }));

    PROOFS.forEach(p => {
      const g = el("g", { class: "proof", tabindex: 0, role: "button", "aria-label": roleById[p.role].name + ": " + p.text }, gProofs);
      el("circle", { cx: p.x, cy: p.y, r: 4.5, fill: ROLE_COLORS[p.role], filter: "url(#glow)" }, g);
      el("circle", { cx: p.x, cy: p.y, r: 16, fill: "transparent" }, g); // larger hit area
      g.addEventListener("click", () => showProof(p));
      g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showProof(p); } });
      g.addEventListener("mouseenter", () => showTip(p.x, p.y, roleById[p.role].name, p.text));
      g.addEventListener("mouseleave", hideTip);
      p.node = g;
    });

    SKILLS.forEach(s => {
      const g = el("g", { class: "skill", tabindex: 0, role: "button", "aria-label": s.name }, gSkills);
      const halo = el("circle", { class: "halo", cx: s.x, cy: s.y, r: 18 }, g);
      halo.style.animationDelay = (Math.random() * -4) + "s";
      el("circle", { class: "core", cx: s.x, cy: s.y, r: 8 }, g);
      const below = s.y > CY + 50;
      const label = el("text", { x: s.x, y: s.y + (below ? (tall ? 46 : 34) : (tall ? -32 : -22)) }, g);
      label.textContent = s.short || s.name;
      g.addEventListener("click", () => { selectSkill(s.id); if (phone.matches) panel.scrollIntoView({ behavior: "smooth", block: "start" }); });
      g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectSkill(s.id); } });
      s.node = g;
    });
  }

  buildSky();
  phone.addEventListener("change", () => { buildSky(); render(); });

  // ---------- Tooltip ----------
  function showTip(x, y, kicker, text) {
    const box = svg.getBoundingClientRect(), scale = box.width / W;
    tip.innerHTML = "<b></b>";
    tip.firstChild.textContent = kicker;
    tip.appendChild(document.createTextNode(text));
    let left = x * scale;
    left = Math.max(150, Math.min(box.width - 150, left));
    tip.style.left = left + "px";
    tip.style.top = y * scale + "px";
    tip.hidden = false;
  }
  function hideTip() { tip.hidden = true; }

  // ---------- Filters ----------
  const filters = document.querySelector(".filters");
  ROLES.forEach(r => {
    const b = document.createElement("button");
    b.className = "chip"; b.dataset.role = r.id;
    b.innerHTML = '<span class="dot"></span>';
    b.firstChild.style.background = ROLE_COLORS[r.id];
    b.appendChild(document.createTextNode(r.name));
    filters.appendChild(b);
  });
  filters.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    state.role = b.dataset.role;
    filters.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === b));
    render();
    if (state.skill) renderSkillPanel(state.skill);
  });

  // ---------- State + render ----------
  const visible = p => (state.role === "all" || p.role === state.role) && (!state.skill || p.skills.includes(state.skill));

  function render() {
    PROOFS.forEach(p => p.node.classList.toggle("dim", !visible(p)));
    links.forEach(l => {
      const on = state.skill === l.skill && visible(l.proof);
      l.line.classList.toggle("on", on);
      l.line.classList.toggle("dim", !!state.skill && !on);
    });
    SKILLS.forEach(s => {
      s.node.classList.toggle("on", s.id === state.skill);
      const reachable = PROOFS.some(p => p.skills.includes(s.id) && (state.role === "all" || p.role === state.role));
      s.node.classList.toggle("dim", (!!state.skill && s.id !== state.skill) || !reachable);
    });
  }

  function selectSkill(id) {
    state.skill = state.skill === id ? null : id;
    render();
    state.skill ? renderSkillPanel(id) : renderIntro();
  }

  const proofLi = p => {
    const li = document.createElement("li");
    const where = document.createElement("div"); where.className = "where";
    const dot = document.createElement("span"); dot.className = "dot"; dot.style.background = ROLE_COLORS[p.role];
    where.append(dot, roleById[p.role].name);
    li.append(where, p.text);
    return li;
  };

  function header(kicker, title, sub) {
    panel.innerHTML = "";
    const back = document.createElement("button"); back.className = "back"; back.textContent = "← All skills";
    back.onclick = () => { state.skill = null; render(); renderIntro(); };
    const k = document.createElement("p"); k.className = "panel-kicker"; k.textContent = kicker;
    const h = document.createElement("h3"); h.textContent = title;
    const s = document.createElement("p"); s.className = "muted"; s.textContent = sub;
    panel.append(back, k, h, s);
  }

  function renderSkillPanel(id) {
    const s = skillById[id];
    const list = PROOFS.filter(visible);
    const roles = new Set(list.map(p => p.role)).size;
    header(list.length + " proof points · " + roles + (roles === 1 ? " chapter" : " chapters"), s.name, s.blurb);
    const ul = document.createElement("ul"); ul.className = "proof-list";
    list.forEach(p => ul.appendChild(proofLi(p)));
    if (!list.length) { const li = document.createElement("li"); li.textContent = "Nothing here for this filter. Try Everywhere."; ul.appendChild(li); }
    panel.appendChild(ul);
  }

  function showProof(p) {
    hideTip();
    if (phone.matches) setTimeout(() => panel.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
    const r = roleById[p.role];
    header(r.name + " · " + r.period, r.title, p.text);
    const k = document.createElement("p"); k.className = "panel-kicker"; k.style.marginTop = "20px"; k.textContent = "Skills this proves";
    const ul = document.createElement("ul"); ul.className = "skill-list";
    p.skills.forEach(id => {
      const li = document.createElement("li"); const b = document.createElement("button");
      b.textContent = skillById[id].name; b.onclick = () => { state.skill = null; selectSkill(id); };
      li.appendChild(b); ul.appendChild(li);
    });
    panel.append(k, ul);
  }

  function renderIntro() {
    panel.innerHTML = '<p class="panel-kicker">Start here</p><h3>Pick a star</h3><p class="muted">' +
      SKILLS.length + " skills, backed by " + PROOFS.length + ' proof points. Choose one in the sky, or from this list:</p>';
    const ul = document.createElement("ul"); ul.className = "skill-list";
    SKILLS.forEach(s => {
      const li = document.createElement("li"); const b = document.createElement("button");
      b.textContent = s.name; b.onclick = () => selectSkill(s.id);
      li.appendChild(b); ul.appendChild(li);
    });
    panel.appendChild(ul);
  }

  renderIntro();
  render();

  // ---------- Timeline ----------
  const tl = document.querySelector(".timeline");
  ROLES.filter(r => r.id !== "learn").forEach(r => {
    const counts = {};
    PROOFS.filter(p => p.role === r.id).forEach(p => p.skills.forEach(id => counts[id] = (counts[id] || 0) + 1));
    const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 4);
    const li = document.createElement("li");
    li.style.setProperty("--c", ROLE_COLORS[r.id]);
    li.innerHTML = '<span class="period"></span><h3></h3><p class="title"></p><div class="tags"></div>';
    li.querySelector(".period").textContent = r.period + " · " + r.sector;
    li.querySelector("h3").textContent = r.name;
    li.querySelector(".title").textContent = r.title;
    top.forEach(id => {
      const b = document.createElement("button"); b.textContent = skillById[id].name;
      b.onclick = () => { state.skill = null; selectSkill(id); document.getElementById("sky").scrollIntoView(); };
      li.querySelector(".tags").appendChild(b);
    });
    tl.appendChild(li);
  });

  // ---------- Count-up stats ----------
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting || reduce) return;
    io.unobserve(e.target);
    const n = e.target, end = +n.dataset.count, pre = n.dataset.prefix || "", suf = n.dataset.suffix || "";
    const t0 = performance.now();
    const step = t => {
      const k = Math.min(1, (t - t0) / 1400), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      n.textContent = pre + v + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  document.querySelectorAll(".num[data-count]").forEach(n => io.observe(n));
})();
