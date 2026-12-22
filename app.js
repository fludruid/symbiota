/* ==========================================================================
   PETRI : CELLS — Interactive Monograph Logic
   1. Live 60fps Mini Force-Topology Atlas Dish (Continuous Physiology + XBR)
   2. Interactive SVG Rule Chord Wheel (Chain / Sort / Shell / Pairs)
   3. Interactive 8-Axis Physiology & Convex Trade-Off Workbench
   4. Interactive Friendly-Contact Crossbreeder (Exact Mendelian/Blended XBR)
   5. Specimen Plate Switchers & Lightbox
   ========================================================================== */

(() => {
  "use strict";

  const BONE   = "#dcd6ca";
  const SLATE  = "#759eb8";
  const COPPER = "#ce6e46";

  // ------------------------------------------------------------------ Seeds
  const SEEDS = [
    { id: "generalist", label: "generalist", short: "GEN", phys: { siphon: 0.00, lytic: 0.00, shell: 0.00, rigidity: 0.00, pulse: 0.00, shed: 0.00, polarity: 0.20, clutch: 0.00 } },
    { id: "antibody",   label: "antibody",   short: "ABY", phys: { siphon: 0.00, lytic: 0.88, shell: 0.00, rigidity: 0.00, pulse: 0.00, shed: 0.00, polarity: 0.20, clutch: 0.00 } },
    { id: "bubbler",    label: "bubbler",    short: "BUB", phys: { siphon: 0.00, lytic: 0.00, shell: 0.00, rigidity: 0.00, pulse: 0.00, shed: 0.88, polarity: 0.08, clutch: 0.00 } },
    { id: "pulsar",     label: "pulsar",     short: "PLS", phys: { siphon: 0.00, lytic: 0.00, shell: 0.00, rigidity: 0.00, pulse: 0.88, shed: 0.00, polarity: 0.20, clutch: 0.00 } },
    { id: "spore",      label: "spore",      short: "SPR", phys: { siphon: 0.00, lytic: 0.00, shell: 0.88, rigidity: 0.00, pulse: 0.00, shed: 0.00, polarity: 0.20, clutch: 0.00 } },
    { id: "parasite",   label: "parasite",   short: "PAR", phys: { siphon: 0.90, lytic: 0.00, shell: 0.00, rigidity: 0.00, pulse: 0.00, shed: 0.00, polarity: 0.20, clutch: 0.00 } },
    { id: "jetter",     label: "jetter",     short: "JET", phys: { siphon: 0.00, lytic: 0.00, shell: 0.00, rigidity: 0.00, pulse: 0.00, shed: 0.88, polarity: 0.92, clutch: 0.00 } },
    { id: "anchor",     label: "anchor",     short: "ANC", phys: { siphon: 0.00, lytic: 0.00, shell: 0.00, rigidity: 0.88, pulse: 0.00, shed: 0.00, polarity: 0.20, clutch: 0.00 } },
    { id: "detonator",  label: "detonator",  short: "DET", phys: { siphon: 0.00, lytic: 0.00, shell: 0.00, rigidity: 0.00, pulse: 0.00, shed: 0.00, polarity: 0.20, clutch: 0.88 } },
    { id: "par+aby",    label: "par+aby",    short: "PAR+ABY", hybrid: true, phys: { siphon: 0.72, lytic: 0.72, shell: 0.00, rigidity: 0.00, pulse: 0.00, shed: 0.00, polarity: 0.20, clutch: 0.00 } },
  ];

  const AXES = [
    { key: "siphon",   name: "Siphon",   sub: "Grazing vs. host contact extraction" },
    { key: "lytic",    name: "Lytic",    sub: "Cytolytic enzymes against siphon & cyst" },
    { key: "shell",    name: "Shell",    sub: "Wall thickness & famine encystment" },
    { key: "rigidity", name: "Rigidity", sub: "Cytoskeleton inertia, stiffness, cohesion" },
    { key: "pulse",    name: "Pulse",    sub: "Contractile heartbeat & neighbour pump" },
    { key: "shed",     name: "Shed",     sub: "Membrane exocytosis vesicle rate" },
    { key: "polarity", name: "Polarity", sub: "0 isotropic rim cloud → 1 rear recoil jet" },
    { key: "clutch",   name: "Clutch",   sub: "0 binary budding → 1 multiple-fission burst" },
  ];

  const NICHE_ORDER = ["ABY", "BUB", "PLS", "SPR", "PAR", "JET", "ANC", "DET"];
  const NICHE_NAME  = {
    GEN: "GENERALIST", ABY: "ANTIBODY", BUB: "BUBBLER", PLS: "PULSAR",
    SPR: "SPORE", PAR: "PARASITE", JET: "JETTER", ANC: "ANCHOR", DET: "DETONATOR",
  };

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function nicheScores(p) {
    return [
      ["ABY", p.lytic],
      ["BUB", p.shed * (1 - p.polarity)],
      ["PLS", p.pulse],
      ["SPR", p.shell],
      ["PAR", p.siphon],
      ["JET", p.shed * p.polarity],
      ["ANC", p.rigidity],
      ["DET", p.clutch],
    ];
  }

  function topTwo(p) {
    const scores = nicheScores(p).sort((a, b) => b[1] - a[1]);
    return [scores[0], scores[1]];
  }

  function classify(p) {
    const scores = nicheScores(p).sort((a, b) => b[1] - a[1]);
    const [p1, s1] = scores[0];
    const [p2, s2] = scores[1];
    const [p3, s3] = scores[2];
    const [, s4]   = scores[3];
    if (s1 < 0.35) return { kind: "GEN", label: "GENERALIST", pair: null, chimera: false };
    if (s2 >= 0.45 && s2 >= s1 * 0.72) {
      const sortN = (arr) => arr.sort((a, b) => NICHE_ORDER.indexOf(a) - NICHE_ORDER.indexOf(b));
      if (s3 >= 0.36 && s3 >= s1 * 0.52) {
        const tri = sortN([p1, p2, p3]);
        const extra = s4 >= 0.36 && s4 >= s1 * 0.52 ? "+" : "";
        const tag = `${tri.join("+")}${extra}`;
        return { kind: "HYB", label: `▲ CHIMERA (${tag})`, pair: tag, chimera: true };
      }
      const pair = sortN([p1, p2]).join("+");
      return { kind: "HYB", label: `HYBRID (${pair})`, pair, chimera: false };
    }
    return { kind: p1, label: NICHE_NAME[p1], pair: null, chimera: false };
  }

  // Rebalanced `Physiology::cost()` & grazing from crates/petri/src/sim.rs
  function physCost(p) {
    const single =
      0.18 * p.siphon * p.siphon +
      0.09 * p.lytic * p.lytic +
      0.04 * p.shell * p.shell +
      0.03 * p.pulse * p.pulse +
      0.03 * p.shed * p.shed +
      0.08 * p.clutch * p.clutch -
      0.14 * p.rigidity * p.rigidity;
    const load = p.siphon + p.lytic + p.shell + p.rigidity + p.pulse + p.shed + p.clutch;
    const poly = 0.32 * Math.pow(Math.max(0, load - 1.10), 2);
    const conflict = 0.24 * p.rigidity * p.clutch;
    return {
      load,
      single,
      poly: poly + conflict,
      mult: Math.max(0.80, 1 + single + poly + conflict),
      graze: clamp(1 - p.siphon / 0.85, 0, 1) * (1 - 0.08 * p.shell) * (1 - 0.28 * p.rigidity) * (1 - 0.08 * p.lytic),
      lifeMult: clamp(3.4 - 2.3 * p.siphon, 1.10, 3.4),
      massMult: 1 + 2.2 * p.rigidity,
    };
  }

  // Exact `Physiology::crossover()` from crates/petri/src/sim.rs
  function crossoverPhys(a, b) {
    const pick = (x, y) => {
      const r = Math.random();
      if (r < 0.30) return x;
      if (r < 0.60) return y;
      const u = 0.25 + 0.50 * Math.random();
      return x * u + y * (1 - u);
    };
    const rMod = Math.random();
    let shed, polarity;
    if (rMod < 0.32)      { shed = a.shed; polarity = a.polarity; }
    else if (rMod < 0.65) { shed = b.shed; polarity = b.polarity; }
    else                  { shed = pick(a.shed, b.shed); polarity = pick(a.polarity, b.polarity); }

    const drift = (v) => clamp(v + (Math.random() - 0.5) * 0.05, 0, 1);
    return {
      siphon:   drift(pick(a.siphon, b.siphon)),
      lytic:    drift(pick(a.lytic, b.lytic)),
      shell:    drift(pick(a.shell, b.shell)),
      rigidity: drift(pick(a.rigidity, b.rigidity)),
      pulse:    drift(pick(a.pulse, b.pulse)),
      shed:     drift(shed),
      polarity: drift(polarity),
      clutch:   drift(pick(a.clutch, b.clutch)),
    };
  }

  // Render blended organelle SVG matching `hud.rs::draw_organelles`
  function renderOrganelleSVG(svg, p, opts = {}) {
    const cx = opts.cx ?? 110;
    const cy = opts.cy ?? 110;
    const r  = opts.r  ?? 64;
    const heading = opts.heading ?? -Math.PI * 0.25;
    const scaleA = (v, lo) => clamp((v - lo) / (1 - lo), 0, 1);

    let out = "";
    // Hairline registration axes
    if (!opts.compact) {
      out += `<line x1="${cx - r - 24}" y1="${cy}" x2="${cx + r + 24}" y2="${cy}" stroke="rgba(220,214,202,0.08)" stroke-width="1"/>`;
      out += `<line x1="${cx}" y1="${cy - r - 24}" x2="${cx}" y2="${cy + r + 24}" stroke="rgba(220,214,202,0.08)" stroke-width="1"/>`;
    }

    // Outer membrane ring (thickens with rigidity)
    const ringW = p.rigidity > 0.35 ? 1.2 + 1.8 * p.rigidity : 1.1;
    const cls = classify(p);
    const outerStroke = cls.kind === "HYB" ? COPPER : (p.siphon > 0.45 ? COPPER : (p.lytic > 0.45 ? SLATE : BONE));
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(220,214,202,0.025)" stroke="${outerStroke}" stroke-opacity="0.78" stroke-width="${ringW.toFixed(2)}"/>`;

    // Heading tick
    const hx = Math.cos(heading), hy = Math.sin(heading);
    out += `<line x1="${cx + hx * r}" y1="${cy + hy * r}" x2="${cx + hx * (r + 10)}" y2="${cy + hy * (r + 10)}" stroke="${BONE}" stroke-opacity="0.65" stroke-width="1.3"/>`;

    // Core node
    out += `<circle cx="${cx}" cy="${cy}" r="${opts.compact ? 2.2 : 3.2}" fill="${BONE}" fill-opacity="0.8"/>`;

    // 1. Bubbler outer dotted halo
    const bub = p.shed * (1 - p.polarity);
    if (bub > 0.28) {
      const k = scaleA(bub, 0.28);
      out += `<circle cx="${cx}" cy="${cy}" r="${r + 8}" fill="none" stroke="${SLATE}" stroke-opacity="${(0.32 + 0.52 * k).toFixed(2)}" stroke-width="1.3" stroke-dasharray="4 5"/>`;
    }
    // 2. Pulsar concentric inner ring
    if (p.pulse > 0.32) {
      const k = scaleA(p.pulse, 0.32);
      const pr = r * (0.56 + 0.16 * k);
      out += `<circle cx="${cx}" cy="${cy}" r="${pr.toFixed(1)}" fill="none" stroke="${BONE}" stroke-opacity="${(0.35 + 0.45 * k).toFixed(2)}" stroke-width="1.4"/>`;
    }
    // 3. Shell / Spore inner wall
    if (p.shell > 0.32) {
      const k = scaleA(p.shell, 0.32);
      out += `<circle cx="${cx}" cy="${cy}" r="${(r - 7).toFixed(1)}" fill="none" stroke="${COPPER}" stroke-opacity="${(0.35 + 0.55 * k).toFixed(2)}" stroke-width="${(1.4 + 1.1 * k).toFixed(2)}"/>`;
    }
    // 4. Parasite dashed siphon rim
    if (p.siphon > 0.32) {
      const k = scaleA(p.siphon, 0.32);
      out += `<circle cx="${cx}" cy="${cy}" r="${(r - 12).toFixed(1)}" fill="none" stroke="${COPPER}" stroke-opacity="${(0.40 + 0.52 * k).toFixed(2)}" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    }
    // 5. Anchor inner structural square
    if (p.rigidity > 0.32) {
      const k = scaleA(p.rigidity, 0.32);
      const a = r * (0.40 + 0.16 * k);
      out += `<rect x="${(cx - a).toFixed(1)}" y="${(cy - a).toFixed(1)}" width="${(a * 2).toFixed(1)}" height="${(a * 2).toFixed(1)}" fill="none" stroke="${BONE}" stroke-opacity="${(0.36 + 0.48 * k).toFixed(2)}" stroke-width="1.35"/>`;
    }
    // 6. Antibody Y-receptor glyph
    if (p.lytic > 0.32) {
      const k = scaleA(p.lytic, 0.32);
      const stem = r * (0.32 + 0.12 * k);
      const fork = r * (0.28 + 0.12 * k);
      const aL = heading - 0.65, aR = heading + 0.65;
      const op = (0.42 + 0.50 * k).toFixed(2);
      out += `<line x1="${(cx - hx * stem).toFixed(1)}" y1="${(cy - hy * stem).toFixed(1)}" x2="${cx}" y2="${cy}" stroke="${SLATE}" stroke-opacity="${op}" stroke-width="1.8"/>`;
      out += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(aL) * fork).toFixed(1)}" y2="${(cy + Math.sin(aL) * fork).toFixed(1)}" stroke="${SLATE}" stroke-opacity="${op}" stroke-width="1.8"/>`;
      out += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(aR) * fork).toFixed(1)}" y2="${(cy + Math.sin(aR) * fork).toFixed(1)}" stroke="${SLATE}" stroke-opacity="${op}" stroke-width="1.8"/>`;
    }
    // 7. Jetter rear nozzle tick
    const jet = p.shed * p.polarity;
    if (jet > 0.28) {
      const k = scaleA(jet, 0.28);
      const len = (opts.compact ? 8 : 14) * (0.65 + 0.55 * k);
      out += `<line x1="${(cx - hx * r).toFixed(1)}" y1="${(cy - hy * r).toFixed(1)}" x2="${(cx - hx * (r + len)).toFixed(1)}" y2="${(cy - hy * (r + len)).toFixed(1)}" stroke="${BONE}" stroke-opacity="${(0.45 + 0.48 * k).toFixed(2)}" stroke-width="2.2"/>`;
    }
    // 8. Detonator rupture cross
    if (p.clutch > 0.45) {
      const k = scaleA(p.clutch, 0.45);
      const a = r * (0.34 + 0.16 * k);
      const op = (0.48 + 0.48 * k).toFixed(2);
      out += `<line x1="${(cx - a).toFixed(1)}" y1="${cy}" x2="${(cx + a).toFixed(1)}" y2="${cy}" stroke="${COPPER}" stroke-opacity="${op}" stroke-width="1.8"/>`;
      out += `<line x1="${cx}" y1="${(cy - a).toFixed(1)}" x2="${cx}" y2="${(cy + a).toFixed(1)}" stroke="${COPPER}" stroke-opacity="${op}" stroke-width="1.8"/>`;
    }
    // 9. Tri-hybrid / quad+ Chimera 3-vertex outer triad mark
    if (cls.chimera) {
      const tr = r + (opts.compact ? 4.5 : 7.5);
      const pts = [0, 1, 2].map(k => {
        const ang = heading + (k * Math.PI * 2) / 3;
        return [cx + Math.cos(ang) * tr, cy + Math.sin(ang) * tr];
      });
      const poly = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
      out += `<polygon points="${poly}" fill="none" stroke="${COPPER}" stroke-opacity="0.72" stroke-width="1.2" stroke-dasharray="3 3"/>`;
      for (const [x, y] of pts) {
        out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${opts.compact ? 1.8 : 2.6}" fill="${COPPER}"/>`;
      }
    }

    svg.innerHTML = out;
  }

  // =========================================================================
  // 1. LIVE INTERACTIVE HERO FTA DISH
  // =========================================================================
  function initHeroDish() {
    const canvas = document.getElementById("hero-dish");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const readout = document.getElementById("dish-readout");
    const topHybridEl = document.getElementById("hero-top-hybrid");
    const seedsWrap = document.getElementById("hero-seeds");
    const btnPipette = document.getElementById("mode-pipette");
    const btnStir = document.getElementById("mode-stir");
    const btnClean = document.getElementById("dish-clean");
    const btnReset = document.getElementById("dish-reset");

    let mode = "pipette";
    let activeSeed = SEEDS.find(s => s.id === "par+aby") || SEEDS[1];
    let cells = [];
    let bridges = [];
    let nextId = 1;
    let totalCrosses = 0;
    let time = 0;

    // 8x8 friendly-rich cyclic rule matrix (social chemistry)
    const RULES = Array.from({ length: 8 }, (_, a) =>
      Array.from({ length: 8 }, (_, b) => {
        if (a === b) return 0.55;
        if ((a + 1) % 8 === b) return 0.65;
        if ((b + 1) % 8 === a) return -0.35;
        return ((a * 7 + b * 13) % 11) / 10 - 0.35;
      })
    );

    // Populate pipette seed pills
    SEEDS.forEach(seed => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pill${seed.hybrid ? " hybrid-pill" : ""}${seed === activeSeed ? " active" : ""}`;
      btn.textContent = seed.label;
      btn.addEventListener("click", () => {
        activeSeed = seed;
        mode = "pipette";
        btnPipette.classList.add("active");
        btnStir.classList.remove("active");
        seedsWrap.querySelectorAll(".pill").forEach(el => el.classList.remove("active"));
        btn.classList.add("active");
      });
      seedsWrap.appendChild(btn);
    });

    btnPipette.addEventListener("click", () => {
      mode = "pipette";
      btnPipette.classList.add("active");
      btnStir.classList.remove("active");
    });
    btnStir.addEventListener("click", () => {
      mode = "stir";
      btnStir.classList.add("active");
      btnPipette.classList.remove("active");
    });

    function spawnCell(x, y, species, phys, radius = 0.055) {
      if (cells.length >= 68) {
        const vIdx = cells.findIndex(c => c.vesicle);
        if (vIdx >= 0) cells.splice(vIdx, 1);
        else cells.shift();
      }
      cells.push({
        id: nextId++,
        x, y,
        vx: (Math.random() - 0.5) * 0.04,
        vy: (Math.random() - 0.5) * 0.04,
        r: radius,
        species: species % 8,
        phys: { ...phys },
        heading: Math.random() * Math.PI * 2,
        phase: Math.random() * Math.PI * 2,
        age: 0,
        lifetime: 0,
        exoClock: Math.random() * 1.4,
        vesicle: false,
      });
    }

    function reseedDish() {
      cells = [];
      bridges = [];
      totalCrosses = 0;
      const picks = [1, 2, 3, 4, 5, 6, 7, 8];
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + Math.random() * 0.2;
        const rad = 0.14 + Math.random() * 0.36;
        const s = SEEDS[picks[i % picks.length]];
        spawnCell(Math.cos(a) * rad, Math.sin(a) * rad, i % 8, s.phys, 0.045 + Math.random() * 0.02);
      }
    }

    btnClean.addEventListener("click", () => {
      cells = [];
      bridges = [];
      totalCrosses = 0;
      mode = "pipette";
      btnPipette.classList.add("active");
      btnStir.classList.remove("active");
    });
    btnReset.addEventListener("click", reseedDish);

    // Coordinate helpers
    function getDishMetrics() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const cx = w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * 0.43;
      return { w, h, dpr, cx, cy, R };
    }

    function pointerToDish(ev) {
      const rect = canvas.getBoundingClientRect();
      const { cx, cy, R } = getDishMetrics();
      return [(ev.clientX - rect.left - cx) / R, (ev.clientY - rect.top - cy) / R];
    }

    let dragging = false;
    let lastPt = null;
    canvas.addEventListener("pointerdown", (ev) => {
      const pt = pointerToDish(ev);
      if (Math.hypot(pt[0], pt[1]) > 0.96) return;
      if (mode === "pipette") {
        const count = ev.shiftKey ? 1 : 3;
        const sp = Math.floor(Math.random() * 8);
        for (let k = 0; k < count; k++) {
          const ang = (k / count) * Math.PI * 2 + Math.random() * 0.5;
          const off = count === 1 ? 0 : 0.055;
          spawnCell(pt[0] + Math.cos(ang) * off, pt[1] + Math.sin(ang) * off, sp, activeSeed.phys, 0.052);
        }
      } else {
        dragging = true;
        lastPt = pt;
      }
    });
    window.addEventListener("pointerup", () => { dragging = false; lastPt = null; });
    canvas.addEventListener("pointermove", (ev) => {
      if (!dragging || mode !== "stir" || !lastPt) return;
      const pt = pointerToDish(ev);
      const dx = pt[0] - lastPt[0];
      const dy = pt[1] - lastPt[1];
      for (const c of cells) {
        const d = Math.hypot(c.x - pt[0], c.y - pt[1]);
        if (d < 0.28) {
          const k = (1 - d / 0.28) ** 2;
          c.vx += dx * k * 8;
          c.vy += dy * k * 8;
        }
      }
      lastPt = pt;
    });

    function step(dt) {
      time += dt;
      const n = cells.length;
      const struts = [];
      const filaments = [];
      const arcs = [];
      const mates = new Array(n).fill(null);

      for (let i = 0; i < n; i++) {
        const a = cells[i];
        a.phase += dt * (2.1 + 1.1 * a.phys.pulse);
        a.age += dt;
        a.lifetime += dt;
        if (a.vesicle) {
          a.r -= dt * 0.012;
          continue;
        }
        const meta = physCost(a.phys);
        const targetR = 0.048 + 0.025 * a.phys.clutch;
        const grow = (0.013 * meta.graze - 0.004 * meta.mult) * dt;
        a.r = clamp(a.r + grow, 0.016, 0.092);

        // Exocytosis (Bubbler / Jetter)
        if (a.phys.shed > 0.35 && a.r > 0.044) {
          a.exoClock += dt * a.phys.shed;
          if (a.exoClock > 2.4 && cells.length < 68) {
            a.exoClock = 0;
            const spread = (1 - a.phys.polarity) * Math.PI;
            const ang = a.heading + Math.PI + (Math.random() * 2 - 1) * spread;
            const rec = 0.14 * a.phys.polarity;
            a.vx -= Math.cos(ang) * rec;
            a.vy -= Math.sin(ang) * rec;
            a.r -= 0.005;
            cells.push({
              id: nextId++,
              x: a.x + Math.cos(ang) * a.r,
              y: a.y + Math.sin(ang) * a.r,
              vx: a.vx + Math.cos(ang) * 0.16,
              vy: a.vy + Math.sin(ang) * 0.16,
              r: 0.020,
              species: a.species,
              phys: SEEDS[0].phys,
              heading: ang,
              phase: 0,
              age: 0,
              lifetime: 0,
              exoClock: 0,
              vesicle: true,
            });
          }
        }
      }

      for (let i = 0; i < n; i++) {
        const a = cells[i];
        if (a.vesicle) continue;
        for (let j = i + 1; j < n; j++) {
          const b = cells[j];
          if (b.vesicle) continue;
          const dx = b.x - a.x, dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1e-4;
          const sum = a.r + b.r;
          const rest = sum * 0.78;
          const reach = sum * 2.5;
          if (dist > reach) continue;
          const nx = dx / dist, ny = dy / dist;
          const rab = RULES[a.species][b.species];
          const rba = RULES[b.species][a.species];
          const ma = 1 + 2.2 * a.phys.rigidity;
          const mb = 1 + 2.2 * b.phys.rigidity;
          const wi = (2 * mb) / (ma + mb), wj = (2 * ma) / (ma + mb);

          if (dist < rest) {
            const comp = 1 - dist / rest;
            const f = -1.6 * comp * sum;
            a.vx += nx * f * wi * dt * 8;
            a.vy += ny * f * wi * dt * 8;
            b.vx -= nx * f * wj * dt * 8;
            b.vy -= ny * f * wj * dt * 8;
            struts.push([a, b, comp]);
          } else if (dist < sum * 1.25) {
            const f = 0.28 * sum * (0.4 + 0.5 * Math.max(rab, rba));
            a.vx += nx * f * wi * dt * 5;
            a.vy += ny * f * wi * dt * 5;
            b.vx -= nx * f * wj * dt * 5;
            b.vy -= ny * f * wj * dt * 5;
            filaments.push([a, b, 1 - (dist - rest) / (sum * 1.25 - rest)]);
          } else if (a.species !== b.species) {
            a.vx += nx * rab * 0.14 * wi * dt * 3;
            a.vy += ny * rab * 0.14 * wi * dt * 3;
            b.vx -= nx * rba * 0.14 * wj * dt * 3;
            b.vy -= ny * rba * 0.14 * wj * dt * 3;
            if (arcs.length < 28 && (rab > 0.45 || rba > 0.45)) {
              arcs.push([rab >= rba ? a : b, rab >= rba ? b : a, Math.max(rab, rba)]);
            }
          }

          // Contact physiology exchange + friendly mate selection
          if (dist < sum) {
            const extAB = 0.012 * a.phys.siphon * (1 - 0.8 * b.phys.siphon) * (1 - 0.85 * b.phys.lytic);
            const extBA = 0.012 * b.phys.siphon * (1 - 0.8 * a.phys.siphon) * (1 - 0.85 * a.phys.lytic);
            const lytAB = 0.014 * a.phys.lytic * (b.phys.siphon + 0.5 * b.phys.shell);
            const lytBA = 0.014 * b.phys.lytic * (a.phys.siphon + 0.5 * a.phys.shell);
            const net = (extAB - extBA + lytAB - lytBA) * dt;
            a.r = clamp(a.r + net, 0.014, 0.092);
            b.r = clamp(b.r - net, 0.014, 0.092);

            if (rab >= 0 && rba >= 0) {
              if (!mates[i]) mates[i] = b;
              if (!mates[j]) mates[j] = a;
            }
          }
        }
      }

      // Division & friendly crossbreeding
      const newborns = [];
      for (let i = 0; i < n; i++) {
        const c = cells[i];
        if (c.vesicle) continue;
        const divR = 0.068 + 0.015 * c.phys.clutch;
        if (c.r >= divR && c.age > 3.5 && cells.length + newborns.length < 56) {
          c.age = 0;
          c.r *= 0.72;
          const mate = mates[i];
          const doCross = mate && Math.random() < 0.55;
          const childPhys = doCross ? crossoverPhys(c.phys, mate.phys) : { ...c.phys };
          const ang = c.heading + (Math.random() - 0.5);
          const child = {
            id: nextId++,
            x: c.x + Math.cos(ang) * c.r * 0.7,
            y: c.y + Math.sin(ang) * c.r * 0.7,
            vx: c.vx + Math.cos(ang) * 0.05,
            vy: c.vy + Math.sin(ang) * 0.05,
            r: c.r * 0.85,
            species: c.species,
            phys: childPhys,
            heading: ang,
            phase: c.phase,
            age: 0,
            lifetime: 0,
            exoClock: 0,
            vesicle: false,
          };
          newborns.push(child);
          if (doCross) {
            totalCrosses++;
            bridges.push({ a: c, b: mate, child, t: 0 });
          }
        }
      }
      for (const nb of newborns) cells.push(nb);

      // Integrate & dish boundary
      for (let i = cells.length - 1; i >= 0; i--) {
        const c = cells[i];
        if (c.vesicle && c.r < 0.008) { cells.splice(i, 1); continue; }
        if (!c.vesicle && c.lifetime > (42 - 18 * c.phys.siphon) && cells.length > 14) {
          c.r -= dt * 0.012;
          if (c.r < 0.017) { cells.splice(i, 1); continue; }
        }
        const damp = Math.exp(-dt * (2.6 + 2.4 * c.phys.rigidity));
        const swim = c.vesicle ? 0 : (1 - 0.75 * c.phys.rigidity) * 0.045;
        c.vx = c.vx * damp + Math.cos(c.heading) * swim * dt - c.x * 0.06 * dt;
        c.vy = c.vy * damp + Math.sin(c.heading) * swim * dt - c.y * 0.06 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        if (!c.vesicle && Math.hypot(c.vx, c.vy) > 0.005) {
          const targetH = Math.atan2(c.vy, c.vx);
          let dh = ((targetH - c.heading + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
          c.heading += dh * Math.min(1, dt * 3);
        }
        const d = Math.hypot(c.x, c.y);
        if (d + c.r > 0.96) {
          const over = d + c.r - 0.96;
          c.x -= (c.x / d) * over;
          c.y -= (c.y / d) * over;
          c.vx *= -0.4;
          c.vy *= -0.4;
        }
      }

      for (let i = bridges.length - 1; i >= 0; i--) {
        bridges[i].t += dt;
        if (bridges[i].t > 2.2) bridges.splice(i, 1);
      }

      draw(struts, filaments, arcs);
      updateHeroStats();
    }

    function draw(struts, filaments, arcs) {
      const { w, h, dpr, cx, cy, R } = getDishMetrics();
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      // Subtle dish ring & cardinal ticks
      ctx.strokeStyle = "rgba(220,214,202,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * (R - 6), cy + Math.sin(a) * (R - 6));
        ctx.lineTo(cx + Math.cos(a) * (R + 6), cy + Math.sin(a) * (R + 6));
        ctx.stroke();
      }

      // Drifting topographic nutrient oasis isolines
      ctx.save();
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = "rgba(220,214,202,0.11)";
      for (let k = 0; k < 3; k++) {
        const ang = time * (0.09 + 0.03 * k) + k * 2.09;
        const ox = cx + Math.cos(ang) * R * 0.34;
        const oy = cy + Math.sin(ang * 0.85) * R * 0.34;
        ctx.beginPath();
        ctx.arc(ox, oy, R * (0.24 + 0.04 * Math.sin(time * 0.4 + k)), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      const px = (c) => [cx + c.x * R, cy + c.y * R];

      // Curved Bezier pursuit streamlines
      for (const [a, b, str] of arcs) {
        const [x1, y1] = px(a), [x2, y2] = px(b);
        const mx = (x1 + x2) * 0.5 - (y2 - y1) * 0.16;
        const my = (y1 + y2) * 0.5 + (x2 - x1) * 0.16;
        ctx.strokeStyle = `rgba(117,158,184,${(0.18 + 0.25 * str).toFixed(2)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(mx, my, x2, y2);
        ctx.stroke();
        const u = (time * 0.55 + (a.id % 13) * 0.08) % 1;
        const qx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2;
        const qy = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2;
        ctx.fillStyle = "rgba(220,214,202,0.75)";
        ctx.beginPath();
        ctx.arc(qx, qy, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cohesion filaments (Slate)
      for (const [a, b, taut] of filaments) {
        const [x1, y1] = px(a), [x2, y2] = px(b);
        ctx.strokeStyle = `rgba(117,158,184,${(0.14 + 0.34 * taut).toFixed(2)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Compression struts (Copper)
      for (const [a, b, comp] of struts) {
        const [x1, y1] = px(a), [x2, y2] = px(b);
        ctx.strokeStyle = `rgba(206,110,70,${(0.28 + 0.60 * comp).toFixed(2)})`;
        ctx.lineWidth = 1.0 + 2.4 * comp;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Conjugation bridges (XBR)
      for (const br of bridges) {
        const fade = Math.max(0, 1 - br.t / 2.2);
        const [x1, y1] = px(br.a), [x2, y2] = px(br.b);
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = `rgba(220,214,202,${(0.85 * fade).toFixed(2)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = `rgba(117,158,184,${(0.9 * fade).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc((x1 + x2) * 0.5, (y1 + y2) * 0.5, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cells + Blended Organelle Glyphs
      for (const c of cells) {
        const [x, y] = px(c);
        const breath = c.vesicle ? 1 : 1 + 0.06 * (1 + 1.5 * c.phys.pulse) * Math.sin(c.phase);
        const rr = Math.max(2, c.r * R * breath);
        const tone = c.species % 3 === 0 ? BONE : (c.species % 3 === 1 ? SLATE : COPPER);

        if (c.vesicle) {
          ctx.save();
          ctx.setLineDash([2, 2]);
          ctx.strokeStyle = "rgba(220,214,202,0.45)";
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.arc(x, y, rr, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          continue;
        }

        ctx.strokeStyle = tone;
        ctx.globalAlpha = 0.52;
        ctx.lineWidth = c.phys.rigidity > 0.35 ? 1.6 : 0.95;
        ctx.beginPath();
        ctx.arc(x, y, rr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;

        ctx.fillStyle = tone;
        ctx.beginPath();
        ctx.arc(x, y, Math.min(2.1, rr * 0.35), 0, Math.PI * 2);
        ctx.fill();

        const hx = Math.cos(c.heading), hy = Math.sin(c.heading);
        // Lytic Y-receptor
        if (c.phys.lytic > 0.32) {
          const stem = rr * 0.40, fork = rr * 0.36;
          ctx.strokeStyle = "rgba(117,158,184,0.85)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(x - hx * stem, y - hy * stem);
          ctx.lineTo(x, y);
          ctx.lineTo(x + Math.cos(c.heading - 0.65) * fork, y + Math.sin(c.heading - 0.65) * fork);
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(c.heading + 0.65) * fork, y + Math.sin(c.heading + 0.65) * fork);
          ctx.stroke();
        }
        // Siphon dashed rim
        if (c.phys.siphon > 0.32) {
          ctx.save();
          ctx.setLineDash([2.5, 2.5]);
          ctx.strokeStyle = "rgba(206,110,70,0.88)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(x, y, Math.max(2, rr - 2.5), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        // Rigidity inner square
        if (c.phys.rigidity > 0.32) {
          const a = rr * 0.48;
          ctx.strokeStyle = "rgba(220,214,202,0.72)";
          ctx.lineWidth = 1.0;
          ctx.strokeRect(x - a, y - a, a * 2, a * 2);
        }
        // Clutch rupture cross
        if (c.phys.clutch > 0.45) {
          const a = rr * 0.42;
          ctx.strokeStyle = "rgba(206,110,70,0.88)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(x - a, y); ctx.lineTo(x + a, y);
          ctx.moveTo(x, y - a); ctx.lineTo(x, y + a);
          ctx.stroke();
        }
        // Rear jet tick
        if (c.phys.shed * c.phys.polarity > 0.28) {
          ctx.strokeStyle = "rgba(220,214,202,0.8)";
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(x - hx * rr, y - hy * rr);
          ctx.lineTo(x - hx * (rr + 5), y - hy * (rr + 5));
          ctx.stroke();
        }
        // Tri-hybrid Chimera triad vertices
        if (classify(c.phys).chimera) {
          ctx.fillStyle = COPPER;
          for (let k = 0; k < 3; k++) {
            const ta = c.heading + (k * Math.PI * 2) / 3;
            ctx.beginPath();
            ctx.arc(x + Math.cos(ta) * (rr + 3.2), y + Math.sin(ta) * (rr + 3.2), 1.7, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.restore();
    }

    let statTick = 0;
    function updateHeroStats() {
      if (++statTick % 12 !== 0) return;
      const living = cells.filter(c => !c.vesicle);
      const hybMap = new Map();
      let hybCount = 0;
      let triCount = 0;
      for (const c of living) {
        const cls = classify(c.phys);
        if (cls.kind === "HYB" && cls.pair) {
          hybCount++;
          if (cls.chimera) triCount++;
          hybMap.set(cls.pair, (hybMap.get(cls.pair) || 0) + 1);
        }
      }
      const triTag = triCount > 0 ? ` · ▲${triCount}` : "";
      readout.textContent = `N ${String(living.length).padStart(2, "0")} · HYB ${String(hybCount).padStart(2, "0")}${triTag} · XBR ${String(totalCrosses).padStart(2, "0")}`;
      const ranked = [...hybMap.entries()].sort((a, b) => b[1] - a[1]);
      if (ranked.length > 0) {
        const [pair, cnt] = ranked[0];
        const pct = Math.round((cnt / hybCount) * 100);
        const mark = pair.split("+").length >= 3 ? "▲ " : "";
        topHybridEl.textContent = `TOP HYBRID: ${mark}${pair} (${cnt} · ${pct}%)`;
      } else {
        topHybridEl.textContent = "TOP HYBRID: —";
      }
    }

    reseedDish();
    let lastTs = performance.now();
    function loop(ts) {
      const dt = Math.min(0.033, (ts - lastTs) / 1000);
      lastTs = ts;
      step(dt);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  // =========================================================================
  // 2. INTERACTIVE RULE CHORD WHEEL (PLATE 01)
  // =========================================================================
  function initChordWheel() {
    const svg = document.getElementById("chord-svg");
    const desc = document.getElementById("chord-desc");
    const pills = document.getElementById("pattern-pills");
    if (!svg || !pills) return;

    const EVOLVED_WEB = [
      [ 0.5,  0.8, -0.1, -0.1,  0.4, -0.1,  0.0, -0.7],
      [-0.6,  0.4,  0.8, -0.1, -0.2,  0.5, -0.1, -0.2],
      [-0.1, -0.9,  0.5, -0.8, -0.1, -0.1,  0.3, -0.1],
      [-0.2, -0.1, -0.8,  0.6,  0.8, -0.1, -0.1,  0.4],
      [ 0.4, -0.5,  0.5, -0.8,  0.5,  0.8, -0.4, -0.1],
      [-0.1,  0.3, -0.1, -0.1, -0.8,  0.5,  0.8, -0.1],
      [-0.1,  0.0,  0.3, -0.1, -0.1, -0.8,  0.7,  0.8],
      [ 0.0, -0.1, -0.1,  0.3, -0.1, -0.1, -0.8,  0.6],
    ];
    const PATTERNS = {
      evolved: {
        desc: "Live-evolved cis-regulatory food web (captured at t=240s on Food Web Rewire): each physiology niche maintains its own distinct row — PLS flipped against SPR (-0.8), DET abandoned chasing ABY (0.0), and PAR locks onto JET (+0.8) while fleeing ANC (-0.4).",
        rule: (a, b) => EVOLVED_WEB[a][b],
      },
      chain: {
        desc: "Cyclic pursuit: each niche chases the next (+0.85) and flees the previous (-0.75), generating travelling spirals and predator-prey waves.",
        rule: (a, b) => a === b ? 0.65 : ((a + 1) % 8 === b ? 0.85 : ((b + 1) % 8 === a ? -0.75 : 0)),
      },
      sort: {
        desc: "Differential adhesion: strong self-cohesion (+0.85) with mutual cross-slot repulsion (-0.65), sorting mixed cells cleanly into segregated organs.",
        rule: (a, b) => a === b ? 0.85 : -0.65,
      },
      shell: {
        desc: "Concentric shells: each slot wraps around its neighbour (+0.72) while repelling distant slots (-0.55), self-assembling layered tissues.",
        rule: (a, b) => {
          if (a === b) return 0.70;
          const d = Math.min((a - b + 8) % 8, (b - a + 8) % 8);
          return d === 1 ? 0.72 : (d >= 3 ? -0.55 : 0.0);
        },
      },
      pairs: {
        desc: "Coupled hunter-prey pairs: even/odd partners chase and flee each other while repelling rival pairs across the dish.",
        rule: (a, b) => {
          if (a === b) return 0.65;
          if (Math.floor(a / 2) === Math.floor(b / 2)) return a % 2 === 0 ? 0.85 : -0.70;
          return -0.45;
        },
      },
    };

    function drawWheel(key) {
      const pat = PATTERNS[key];
      const cx = 160, cy = 160, R = 114;
      const pts = Array.from({ length: 8 }, (_, k) => {
        const a = (k / 8) * Math.PI * 2 - Math.PI / 2;
        return [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
      });
      let out = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(220,214,202,0.18)" stroke-width="1"/>`;
      for (let a = 0; a < 8; a++) {
        for (let b = 0; b < 8; b++) {
          if (a === b) continue;
          const v = pat.rule(a, b);
          if (Math.abs(v) < 0.2) continue;
          const [x1, y1] = pts[a], [x2, y2] = pts[b];
          const mx = cx * 0.76 + x1 * 0.24;
          const my = cy * 0.76 + y1 * 0.24;
          const col = v > 0 ? SLATE : COPPER;
          const op = (0.22 + 0.54 * Math.abs(v)).toFixed(2);
          out += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${(0.9 + 0.9 * Math.abs(v)).toFixed(2)}"/>`;
        }
      }
      pts.forEach(([x, y], k) => {
        const col = k % 3 === 0 ? BONE : (k % 3 === 1 ? SLATE : COPPER);
        out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${col}"/>`;
        out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5" fill="none" stroke="rgba(220,214,202,0.4)" stroke-width="1"/>`;
        const lx = cx + ((x - cx) / R) * (R + 23);
        const ly = cy + ((y - cy) / R) * (R + 23) + 3.5;
        out += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="${BONE}" fill-opacity="0.82">${NICHE_ORDER[k]}</text>`;
      });
      svg.innerHTML = out;
      desc.textContent = pat.desc;
    }

    pills.querySelectorAll(".pill").forEach(btn => {
      btn.addEventListener("click", () => {
        pills.querySelectorAll(".pill").forEach(el => el.classList.remove("active"));
        btn.classList.add("active");
        drawWheel(btn.dataset.pattern);
      });
    });
    drawWheel("evolved");
  }

  // =========================================================================
  // 3. INTERACTIVE 8-AXIS PHYSIOLOGY WORKBENCH (PLATE 02)
  // =========================================================================
  function initGenomeLab() {
    const presetsWrap = document.getElementById("genome-presets");
    const slidersWrap = document.getElementById("genome-sliders");
    const svg = document.getElementById("organelle-svg");
    if (!presetsWrap || !slidersWrap || !svg) return;

    const current = { ...SEEDS.find(s => s.id === "par+aby").phys };
    const extraPresets = [
      ...SEEDS,
      { id: "aby+pls+det", label: "▲ aby+pls+det", hybrid: true, phys: { siphon: 0, lytic: 0.64, shell: 0, rigidity: 0, pulse: 0.56, shed: 0, polarity: 0.2, clutch: 0.52 } },
      { id: "anc+det", label: "anc+det", hybrid: true, phys: { siphon: 0, lytic: 0, shell: 0, rigidity: 0.72, pulse: 0, shed: 0, polarity: 0.2, clutch: 0.74 } },
      { id: "super",   label: "super-cell (all 1.0)", phys: { siphon: 1, lytic: 1, shell: 1, rigidity: 1, pulse: 1, shed: 1, polarity: 0.5, clutch: 1 } },
    ];

    const inputs = {};
    const valEls = {};

    AXES.forEach(ax => {
      const row = document.createElement("div");
      row.className = "slider-row";
      row.innerHTML = `
        <div class="slider-name">${ax.name}<span class="slider-sub">${ax.sub}</span></div>
        <input class="fta-range" type="range" min="0" max="1" step="0.01" value="${current[ax.key].toFixed(2)}" aria-label="${ax.name}" />
        <div class="slider-val">${current[ax.key].toFixed(2)}</div>
      `;
      const input = row.querySelector("input");
      const valEl = row.querySelector(".slider-val");
      input.addEventListener("input", () => {
        current[ax.key] = parseFloat(input.value);
        valEl.textContent = current[ax.key].toFixed(2);
        presetsWrap.querySelectorAll(".pill").forEach(el => el.classList.remove("active"));
        updateInspector();
      });
      inputs[ax.key] = input;
      valEls[ax.key] = valEl;
      slidersWrap.appendChild(row);
    });

    extraPresets.forEach(pr => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pill${pr.hybrid ? " hybrid-pill" : ""}${pr.id === "par+aby" ? " active" : ""}`;
      btn.textContent = pr.label;
      btn.addEventListener("click", () => {
        Object.assign(current, pr.phys);
        for (const ax of AXES) {
          inputs[ax.key].value = current[ax.key].toFixed(2);
          valEls[ax.key].textContent = current[ax.key].toFixed(2);
        }
        presetsWrap.querySelectorAll(".pill").forEach(el => el.classList.remove("active"));
        btn.classList.add("active");
        updateInspector();
      });
      presetsWrap.appendChild(btn);
    });

    function updateInspector() {
      const cls = classify(current);
      const m = physCost(current);
      document.getElementById("insp-phenotype").textContent = cls.label;
      renderOrganelleSVG(svg, current);

      const setBar = (idBar, idVal, pct, text, warn = false) => {
        const bar = document.getElementById(idBar);
        bar.style.width = `${clamp(pct, 0, 100).toFixed(1)}%`;
        bar.classList.toggle("warn", warn);
        document.getElementById(idVal).textContent = text;
      };

      setBar("m-graze", "v-graze", m.graze * 100, `${Math.round(m.graze * 100)}%`, m.graze < 0.25);
      setBar("m-load",  "v-load",  (m.load / 4.0) * 100, m.load.toFixed(2), m.load > 1.7);
      setBar("m-cost",  "v-cost",  Math.min(100, (m.mult / 4.0) * 100), `${m.mult.toFixed(2)}×`, m.mult > 1.45);
      setBar("m-life",  "v-life",  (m.lifeMult / 3.4) * 100, `${m.lifeMult.toFixed(2)}×`, m.lifeMult < 1.8);
      setBar("m-mass",  "v-mass",  (m.massMult / 3.2) * 100, `${m.massMult.toFixed(2)}×`, false);

      const verdict = document.getElementById("insp-verdict");
      if (m.mult > 2.2) {
        verdict.innerHTML = `<strong>Polymath overload (${m.mult.toFixed(2)}&times; upkeep):</strong> Total trait load ${m.load.toFixed(2)} triggers a steep convex penalty (+${m.poly.toFixed(2)}). Selection immediately culls bloated super-cells.`;
      } else if (cls.chimera) {
        verdict.innerHTML = `<strong>Tri-hybrid chimera (&blacktriangle; ${cls.pair}):</strong> Expresses three distinct niches simultaneously with the outer 3-vertex Copper triad mark at ${m.mult.toFixed(2)}&times; upkeep (+${m.poly.toFixed(2)} tax). Rare, high-maintenance apex recombinants.`;
      } else if (cls.kind === "HYB") {
        verdict.innerHTML = `<strong>Viable dual-hybrid (${cls.pair}):</strong> Expresses both organelles simultaneously at ${m.mult.toFixed(2)}&times; upkeep (polymath tax +${m.poly.toFixed(2)}). Survives whenever the trait synergy outperforms pure specialists.`;
      } else if (cls.kind === "GEN") {
        verdict.innerHTML = `<strong>Low-cost generalist:</strong> Minimal metabolic load (${m.mult.toFixed(2)}&times; upkeep), full dish grazing, and maximum longevity (${m.lifeMult.toFixed(2)}&times; lifespan).`;
      } else {
        verdict.innerHTML = `<strong>Focused specialist (${cls.label}):</strong> Zero polymath penalty (load ${m.load.toFixed(2)} &le; 1.10). Efficiently occupies a distinct ecological niche at ${m.mult.toFixed(2)}&times; upkeep.`;
      }
    }

    updateInspector();
  }

  // =========================================================================
  // 4. INTERACTIVE CROSSBREEDER (PLATE 03)
  // =========================================================================
  function initCrossbreeder() {
    const selA = document.getElementById("parent-a");
    const selB = document.getElementById("parent-b");
    const svgA = document.getElementById("parent-a-svg");
    const svgB = document.getElementById("parent-b-svg");
    const btn  = document.getElementById("roll-cross");
    const strip = document.getElementById("f1-strip");
    if (!selA || !selB || !strip) return;

    SEEDS.forEach(s => {
      selA.add(new Option(s.label.toUpperCase(), s.id));
      selB.add(new Option(s.label.toUpperCase(), s.id));
    });
    selA.value = "parasite";
    selB.value = "antibody";

    const getSeed = (id) => SEEDS.find(s => s.id === id) || SEEDS[0];

    function renderParents() {
      renderOrganelleSVG(svgA, getSeed(selA.value).phys, { cx: 60, cy: 60, r: 36, compact: true });
      renderOrganelleSVG(svgB, getSeed(selB.value).phys, { cx: 60, cy: 60, r: 36, compact: true });
    }

    function rollBrood() {
      const pa = getSeed(selA.value).phys;
      const pb = getSeed(selB.value).phys;
      strip.innerHTML = "";
      for (let k = 0; k < 4; k++) {
        const child = crossoverPhys(pa, pb);
        const cls = classify(child);
        const cost = physCost(child);
        const card = document.createElement("div");
        card.className = `f1-card${cls.kind === "HYB" ? " is-hybrid" : ""}`;
        const svgId = `f1-svg-${k}`;
        card.innerHTML = `
          <svg id="${svgId}" viewBox="0 0 100 100" width="76" height="76"></svg>
          <div class="f1-tag">${cls.pair ? `${cls.chimera ? "▲ " : "HYB "}${cls.pair}` : cls.kind}</div>
          <div class="f1-meta">${cost.mult.toFixed(2)}&times; BURN · ${Math.round(cost.graze * 100)}% GRZ</div>
        `;
        strip.appendChild(card);
        renderOrganelleSVG(card.querySelector("svg"), child, { cx: 50, cy: 50, r: 30, compact: true });
      }
    }

    selA.addEventListener("change", () => { renderParents(); rollBrood(); });
    selB.addEventListener("change", () => { renderParents(); rollBrood(); });
    btn.addEventListener("click", rollBrood);
    renderParents();
    rollBrood();
  }

  // =========================================================================
  // 5. SPECIMEN PLATE SWITCHERS & LIGHTBOX
  // =========================================================================
  function initViewers() {
    document.querySelectorAll("[data-bp-plate]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-bp-plate]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("bp-img").src = btn.dataset.bpPlate;
        document.getElementById("bp-cap").textContent = btn.dataset.bpCap;
      });
    });

    document.querySelectorAll("[data-med-plate]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-med-plate]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("med-img").src = btn.dataset.medPlate;
        document.getElementById("med-cap").textContent = btn.dataset.medCap;
      });
    });

    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightbox-img");
    document.querySelectorAll("[data-lightbox]").forEach(wrap => {
      wrap.addEventListener("click", () => {
        const img = wrap.querySelector("img");
        if (!img) return;
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lb.classList.add("open");
      });
    });
    lb.addEventListener("click", () => lb.classList.remove("open"));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lb.classList.remove("open");
    });
  }

  // Subtle topbar scroll-spy
  function initScrollSpy() {
    const links = [...document.querySelectorAll(".nav-links a[href^='#']")];
    const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
        }
      }
    }, { rootMargin: "-30% 0px -55% 0px" });
    sections.forEach(s => io.observe(s));
  }

  // Boot all interactive instruments
  initHeroDish();
  initChordWheel();
  initGenomeLab();
  initCrossbreeder();
  initViewers();
  initScrollSpy();
})();
