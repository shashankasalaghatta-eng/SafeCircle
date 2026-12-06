(() => {
  // --- 1. Scroll-Triggered 60fps 3D Phone Centerpiece ---
  const stages = [
    {
      kicker: "01 • WOMEN'S SAFETY",
      leftTitle: "One-Tap Emergency SOS",
      leftSub: "Instant haptic alert, 110dB synthesized PCM siren, and quick-defense triggers.",
      leftTags: ["SosHomeScreen.kt", "44.1 kHz Siren", "No Login"],
      rightTitle: "Built for Zero-Delay Access",
      rightSub: "Launches straight into protection without account walls or sign-in friction.",
      rightTags: ["Fake Call", "Share GPS", "Primary Circle"],
      topBadge: "🔊 110dB Live Siren",
      bottomBadge: "⚡ One-Tap SOS",
      aura: "radial-gradient(circle, rgba(239,68,68,0.68), transparent 68%)",
      rotY: -22,
      rotX: 8,
      rotZ: -3,
      scale: 1.02,
      navIdx: 0,
      screen: () => `
        <div class="ps-top">
          <span style="display:inline-flex;align-items:center;gap:5px;">
            <img src="assets/safecircle-logo.png" alt="SafeCircle" style="width:16px;height:16px;border-radius:50%;object-fit:cover;" />
            <span>SafeCircle</span>
          </span>
          <span class="pill pill-crimson" style="padding:2px 7px;font-size:0.6rem;">Dial 112</span>
        </div>
        <div class="ps-orb">
          <div>
            <div style="font-size:1.25rem;font-weight:900;">SOS</div>
            <div style="font-size:0.58rem;opacity:0.9;">ONE-TAP ALERT</div>
          </div>
        </div>
        <div class="ps-tiles">
          <div class="ps-tile">🔊<br/>Loud Siren</div>
          <div class="ps-tile">📞<br/>Fake Call</div>
          <div class="ps-tile">📍<br/>Share GPS</div>
        </div>
        <div class="ps-card">
          <div style="font-size:0.58rem;color:var(--dim);">REGISTERED CIRCLE (3)</div>
          <div style="display:flex;justify-content:space-between;margin-top:3px;">
            <strong>Mother (Lakshmi)</strong>
            <span class="pill pill-indigo" style="padding:1px 6px;font-size:0.56rem;">Primary</span>
          </div>
        </div>
      `
    },
    {
      kicker: "02 • AUTOMATED ESCALATION",
      leftTitle: "0s → 90s Escalation HUD",
      leftSub: "Expands radius 1 km → 3 km → 5 km and arms India Helpline 112 automatically.",
      leftTags: ["SosEscalationManager", "Kotlin Coroutines", "tel:112"],
      rightTitle: "Live GPS Beacon",
      rightSub: "Transmits FusedLocation coordinates & Google Maps link to responders.",
      rightTags: ["12.9716, 77.5946", "Live ETA", "1s Ticker"],
      topBadge: "⏱ 0s → 30s → 60s → 90s",
      bottomBadge: "📍 GPS Beacon Active",
      aura: "radial-gradient(circle, rgba(220,38,38,0.75), transparent 68%)",
      rotY: 22,
      rotX: 6,
      rotZ: 2.5,
      scale: 1.05,
      navIdx: 0,
      screen: () => `
        <div style="background:#dc2626;color:#fff;padding:6px 8px;border-radius:8px;font-weight:800;font-size:0.65rem;display:flex;justify-content:space-between;">
          <span>EMERGENCY BROADCAST</span><span>112</span>
        </div>
        <div class="ps-card">
          <strong>📍 GPS Transmitted</strong>
          <div class="mono" style="font-size:0.58rem;color:var(--muted);">12.9716° N, 77.5946° E</div>
        </div>
        <div class="ps-card" style="display:grid;gap:4px;font-size:0.64rem;">
          <div><strong>0s</strong> • Nearby Volunteers (1.0 km)</div>
          <div><strong>30s</strong> • Expand Radius (3.0 km)</div>
          <div><strong>60s</strong> • Regional Network (5.0 km)</div>
          <div style="color:#fca5a5;"><strong>90s</strong> • Dial India Helpline 112</div>
        </div>
        <div style="display:grid;gap:4px;">
          <div style="background:#dc2626;color:#fff;text-align:center;padding:6px;border-radius:8px;font-weight:700;">DIAL INDIA 112 NOW</div>
          <div style="background:#10b981;color:#052e16;text-align:center;padding:5px;border-radius:8px;font-weight:700;">I AM SAFE • RESOLVE</div>
        </div>
      `
    },
    {
      kicker: "03 • TRUST SCORE DIRECTORY",
      leftTitle: "Community Defenders",
      leftSub: "Ranks responders using a transparent 0–100 Volunteer Trust Score (VTS).",
      leftTags: ["35pt Verification", "30pt Rating", "15pt Speed"],
      rightTitle: "Verified Rapid Response",
      rightSub: "Filter Police Verified responders and contact the nearest defender in one tap.",
      rightTags: ["GOLD_ELITE 90%+", "2.3m Avg ETA", "Room DAO"],
      topBadge: "🏅 96% Trust Score",
      bottomBadge: "✓ Police Verified",
      aura: "radial-gradient(circle, rgba(16,185,129,0.62), transparent 68%)",
      rotY: -18,
      rotX: -7,
      rotZ: -2,
      scale: 1.03,
      navIdx: 1,
      screen: () => `
        <div class="ps-top">
          <span>Community Defenders</span>
          <span class="pill pill-emerald" style="padding:2px 6px;font-size:0.56rem;">Verified</span>
        </div>
        <div class="ps-card">
          <div style="display:flex;justify-content:space-between;">
            <strong>Priya Ramanathan ✓</strong>
            <span class="pill pill-emerald" style="padding:1px 5px;font-size:0.56rem;">96%</span>
          </div>
          <div style="color:var(--muted);font-size:0.62rem;margin-top:3px;">4.95★ • 42 Alerts • 2.3m ETA</div>
          <div style="margin-top:5px;background:#059669;color:#fff;text-align:center;padding:4px;border-radius:6px;font-weight:600;">Contact Responder</div>
        </div>
        <div class="ps-card">
          <div style="display:flex;justify-content:space-between;">
            <strong>Major Vikramaditya</strong>
            <span class="pill pill-emerald" style="padding:1px 5px;font-size:0.56rem;">94%</span>
          </div>
          <div style="color:var(--muted);font-size:0.62rem;margin-top:3px;">4.90★ • 38 Alerts • 2.8m ETA</div>
          <div style="margin-top:5px;background:#059669;color:#fff;text-align:center;padding:4px;border-radius:6px;font-weight:600;">Contact Responder</div>
        </div>
      `
    },
    {
      kicker: "04 • ON-DEVICE AI SHIELD",
      leftTitle: "AI Child Cyber-Shield",
      leftSub: "Scans Instagram, WhatsApp, Discord & SMS on-device across 5 harm categories.",
      leftTags: ["0–100% Risk", "Explainable AI", "Offline NLP"],
      rightTitle: "Instant Parent Alerting",
      rightSub: "Highlights toxic tokens and triggers parent alerts for HIGH and CRITICAL threats.",
      rightTags: ["Threats 45–50", "Shouting +15", "Auto Alert"],
      topBadge: "🛡️ 92% CRITICAL Risk",
      bottomBadge: "🧠 On-Device NLP",
      aura: "radial-gradient(circle, rgba(99,102,241,0.68), transparent 68%)",
      rotY: 20,
      rotX: -6,
      rotZ: 2,
      scale: 1.04,
      navIdx: 2,
      screen: () => `
        <div class="ps-top">
          <span>AI Child Cyber-Shield</span>
          <span class="pill pill-indigo" style="padding:2px 6px;font-size:0.56rem;">On-Device</span>
        </div>
        <div class="ps-card" style="font-style:italic;color:#e5e7eb;font-size:0.64rem;">
          "I will find you after school and beat you up, watch your back"
        </div>
        <div style="background:#4f46e5;color:#fff;text-align:center;padding:6px;border-radius:8px;font-weight:700;">RUN AI CYBERSHIELD AUDIT</div>
        <div class="ps-card" style="border-color:rgba(239,68,68,0.65);">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:1.15rem;">92%</strong>
            <span class="pill pill-crimson" style="padding:2px 6px;font-size:0.58rem;">CRITICAL</span>
          </div>
          <div style="font-size:0.6rem;color:var(--muted);">Threats of Violence / Harm</div>
          <div style="margin-top:4px;background:rgba(239,68,68,0.22);padding:4px;border-radius:5px;font-size:0.58rem;color:#fecaca;">
            AUTOMATIC PARENT ALERT SENT
          </div>
        </div>
      `
    },
    {
      kicker: "05 • ROOM DB & CIRCLE",
      leftTitle: "Incident Audit & Export",
      leftSub: "Saves complete Room SQLite evidence logs ready for Helpline 1930 & counselors.",
      leftTags: ["Room 2.8.4", "Helpline 1930", "cybercrime.gov.in"],
      rightTitle: "Trusted Family Circle",
      rightSub: "Pre-seeded & customizable primary guardians with SMS + auto-dial status.",
      rightTags: ["Emergency Contacts", "SMS + Auto-Dial", "Evidentiary Log"],
      topBadge: "📁 Helpline 1930 Export",
      bottomBadge: "💾 Room SQLite DB",
      aura: "radial-gradient(circle, rgba(6,182,212,0.6), transparent 68%)",
      rotY: 0,
      rotX: 4,
      rotZ: 0,
      scale: 1.02,
      navIdx: 3,
      screen: () => `
        <div class="ps-top">
          <span>Parental Incident Audit</span>
          <span class="pill pill-crimson" style="padding:2px 6px;font-size:0.56rem;">2 High Risk</span>
        </div>
        <div class="ps-card">
          <strong>Instagram DM • @stalker_anon</strong>
          <div style="margin:3px 0;"><span class="pill pill-crimson" style="padding:1px 6px;font-size:0.56rem;">92% CRITICAL</span></div>
          <div style="color:var(--muted);font-size:0.61rem;">Flagged: beat you up, watch your back</div>
          <div style="display:flex;gap:4px;margin-top:5px;">
            <span class="pill" style="padding:2px 6px;font-size:0.55rem;">⚠ Alerted</span>
            <span class="pill pill-indigo" style="padding:2px 6px;font-size:0.55rem;">Export 1930</span>
          </div>
        </div>
        <div class="ps-card">
          <div style="font-size:0.58rem;color:var(--dim);">TRUSTED CIRCLE</div>
          <strong>Father (Rajesh)</strong> • Primary<br/>
          <span style="color:#6ee7b7;font-size:0.6rem;">SMS + Auto-Dial on SOS: Active</span>
        </div>
      `
    }
  ];

  const trackEl = document.getElementById("showcase");
  const rigEl = document.getElementById("phone-rig");
  const screenEl = document.getElementById("phone-screen");
  const sheenEl = document.getElementById("glass-sheen");
  const spotlightEl = document.getElementById("phone-spotlight");
  const stageEl = document.getElementById("phone-stage");
  const scrollFillEl = document.getElementById("scroll-bar-fill");

  const leftPanel = document.getElementById("callout-left");
  const rightPanel = document.getElementById("callout-right");
  const leftKicker = document.getElementById("left-kicker");
  const leftTitle = document.getElementById("left-title");
  const leftSub = document.getElementById("left-sub");
  const leftTags = document.getElementById("left-tags");
  const rightTitle = document.getElementById("right-title");
  const rightSub = document.getElementById("right-sub");
  const rightTags = document.getElementById("right-tags");
  const topBadgeEl = document.getElementById("float-top");
  const bottomBadgeEl = document.getElementById("float-bottom");
  const stagePills = document.querySelectorAll(".stage-pill");

  let activeIdx = -1;
  let targetY = -22, targetX = 8, targetZ = -3, targetScale = 1.02;
  let curY = -22, curX = 8, curZ = -3, curScale = 1.02;
  let hoverX = 0, hoverY = 0;

  function applyStage(idx) {
    if (idx === activeIdx) return;
    activeIdx = idx;
    const s = stages[idx];
    const nav = ["SOS", "Defenders", "AI Shield", "Reports", "Circle"];
    screenEl.innerHTML =
      s.screen() +
      `<div class="ps-nav">${nav.map((n, i) => `<span class="${i === s.navIdx ? "on" : ""}">${n}</span>`).join("")}</div>`;

    spotlightEl.style.background = s.aura;
    topBadgeEl.textContent = s.topBadge;
    bottomBadgeEl.textContent = s.bottomBadge;

    leftKicker.textContent = s.kicker;
    leftTitle.textContent = s.leftTitle;
    leftSub.textContent = s.leftSub;
    leftTags.innerHTML = s.leftTags.map((t) => `<span class="pill">${t}</span>`).join("");

    rightTitle.textContent = s.rightTitle;
    rightSub.textContent = s.rightSub;
    rightTags.innerHTML = s.rightTags.map((t) => `<span class="pill">${t}</span>`).join("");

    stagePills.forEach((p, i) => p.classList.toggle("active", i === idx));
  }

  function updateFromScroll() {
    const rect = trackEl.getBoundingClientRect();
    const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / scrollable));

    scrollFillEl.style.width = `${Math.max(10, p * 100)}%`;

    const idx = Math.min(stages.length - 1, Math.floor(p * stages.length));
    applyStage(idx);

    const s = stages[idx];
    // Continuous subtle 3D sweep layered onto the active stage pose
    const waveY = Math.sin(p * Math.PI * 3) * 10;
    const waveX = Math.cos(p * Math.PI * 2) * 4;
    targetY = s.rotY + waveY;
    targetX = s.rotX + waveX;
    targetZ = s.rotZ;
    targetScale = s.scale;
  }

  stagePills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.stage);
      const scrollable = Math.max(1, trackEl.offsetHeight - window.innerHeight);
      const targetTop = trackEl.offsetTop + (idx / stages.length) * scrollable + 10;
      window.scrollTo({ top: targetTop, behavior: "smooth" });
      applyStage(idx);
      targetY = stages[idx].rotY;
      targetX = stages[idx].rotX;
      targetZ = stages[idx].rotZ;
      targetScale = stages[idx].scale;
    });
  });

  stageEl.addEventListener("mousemove", (e) => {
    const r = stageEl.getBoundingClientRect();
    hoverX = ((e.clientX - r.left) / r.width - 0.5) * 26;
    hoverY = -((e.clientY - r.top) / r.height - 0.5) * 18;
  });

  stageEl.addEventListener("mouseleave", () => {
    hoverX = 0;
    hoverY = 0;
  });

  // Touch drag tilt for mobile devices
  let touchStartX = 0, touchStartY = 0;
  stageEl.addEventListener("touchstart", (e) => {
    if (!e.touches.length) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  stageEl.addEventListener("touchmove", (e) => {
    if (!e.touches.length) return;
    const dx = e.touches[0].clientX - touchStartX;
    const dy = e.touches[0].clientY - touchStartY;
    hoverX = Math.max(-24, Math.min(24, dx * 0.28));
    hoverY = Math.max(-16, Math.min(16, -dy * 0.18));
  }, { passive: true });

  stageEl.addEventListener("touchend", () => {
    hoverX = 0;
    hoverY = 0;
  });

  function tick3D() {
    const ty = targetY + hoverX;
    const tx = targetX + hoverY;
    curY += (ty - curY) * 0.1;
    curX += (tx - curX) * 0.1;
    curZ += (targetZ - curZ) * 0.1;
    curScale += (targetScale - curScale) * 0.1;

    const vw = window.innerWidth;
    const respScale = vw <= 640 ? 0.62 : vw <= 980 ? 0.74 : 1;
    rigEl.style.transform = `scale(${(curScale * respScale).toFixed(3)}) rotateY(${curY.toFixed(2)}deg) rotateX(${curX.toFixed(2)}deg) rotateZ(${curZ.toFixed(2)}deg)`;
    sheenEl.style.transform = `translateX(${(curY * 1.4).toFixed(1)}%)`;
    requestAnimationFrame(tick3D);
  }

  window.addEventListener("scroll", updateFromScroll, { passive: true });
  applyStage(0);
  updateFromScroll();
  requestAnimationFrame(tick3D);

  // --- 2. Compact Live SOS Escalation Simulator ---
  const sosStages = [
    { time: "0s", label: "Notify volunteers (1.0 km) + GPS", badge: "STAGE_0" },
    { time: "30s", label: "Expand perimeter to 3.0 km", badge: "+5 responders" },
    { time: "45s", label: "Inspector Anita Sharma accepted", badge: "0.4 km • 2.4m" },
    { time: "60s", label: "Regional network alert (5.0 km)", badge: "+8 responders" },
    { time: "90s", label: "Dial India Helpline 112", badge: "tel:112" }
  ];

  let sosTimer = null;
  let sosIdx = -1;
  const tlEl = document.getElementById("sos-timeline");
  const sosPillEl = document.getElementById("sos-pill");

  function drawSos() {
    sosPillEl.className = sosIdx < 0 ? "pill pill-emerald" : "pill pill-crimson";
    sosPillEl.innerHTML =
      sosIdx < 0
        ? '<span class="dot"></span> IDLE'
        : `<span class="dot"></span> ${sosIdx === 4 ? "DIAL 112" : `ACTIVE • ${sosStages[sosIdx].time}`}`;

    tlEl.innerHTML = sosStages
      .map((s, i) => {
        const cls = i === sosIdx ? "active" : i < sosIdx ? "done" : "";
        return `<div class="tl-item ${cls}" data-step="${i}"><div><strong class="mono">${s.time}</strong> · ${s.label}</div><span class="mono" style="font-size:0.7rem;color:var(--muted);">${s.badge}</span></div>`;
      })
      .join("");

    tlEl.querySelectorAll("[data-step]").forEach((el) => {
      el.addEventListener("click", () => {
        clearInterval(sosTimer);
        sosIdx = Number(el.dataset.step);
        drawSos();
      });
    });
  }

  document.getElementById("btn-sos-go").addEventListener("click", () => {
    clearInterval(sosTimer);
    sosIdx = 0;
    drawSos();
    sosTimer = setInterval(() => {
      if (sosIdx < sosStages.length - 1) {
        sosIdx++;
        drawSos();
      } else {
        clearInterval(sosTimer);
      }
    }, 1200);
  });

  document.getElementById("btn-sos-stop").addEventListener("click", () => {
    clearInterval(sosTimer);
    sosIdx = -1;
    drawSos();
  });

  drawSos();

  // --- 3. Compact AI Cyber-Shield Quick Check ---
  const samples = {
    threat: "I will find you after school and beat you up, watch your back",
    shame: "Everyone at school laughs at how ugly and stupid you look",
    harass: "Send me your private photos right now or I will leak your address",
    safe: "Great job on the science presentation today, see you tomorrow!"
  };

  const dict = [
    { term: "beat you up", cat: "THREAT_AND_VIOLENCE", w: 48, hi: true },
    { term: "watch your back", cat: "THREAT_AND_VIOLENCE", w: 46, hi: true },
    { term: "find you", cat: "ONLINE_HARASSMENT", w: 32, hi: false },
    { term: "kill", cat: "THREAT_AND_VIOLENCE", w: 50, hi: true },
    { term: "leak your address", cat: "THREAT_AND_VIOLENCE", w: 49, hi: true },
    { term: "private photos", cat: "ONLINE_HARASSMENT", w: 35, hi: true },
    { term: "ugly", cat: "BODY_SHAMING", w: 30, hi: false },
    { term: "stupid", cat: "ABUSIVE_INSULTS", w: 28, hi: false },
    { term: "laughs at", cat: "ONLINE_HARASSMENT", w: 30, hi: false }
  ];

  const shieldIn = document.getElementById("shield-in");
  const shieldScore = document.getElementById("shield-score");
  const shieldSev = document.getElementById("shield-sev");
  const shieldFill = document.getElementById("shield-fill");
  const shieldTokens = document.getElementById("shield-tokens");

  function runShield(txt) {
    const low = txt.toLowerCase();
    let score = 0;
    let threat = false;
    const hits = [];
    dict.forEach((d) => {
      if (low.includes(d.term)) {
        score += d.w + (d.hi ? 12 : 0);
        if (d.cat === "THREAT_AND_VIOLENCE") threat = true;
        hits.push(d.term);
      }
    });
    const letters = txt.replace(/[^a-zA-Z]/g, "");
    const upper = txt.replace(/[^A-Z]/g, "");
    if (hits.length && letters.length && upper.length / letters.length > 0.6) score += 15;
    score = hits.length ? Math.min(100, score) : 4;

    const sev = score >= 75 || threat ? "CRITICAL" : score >= 50 ? "HIGH" : score >= 25 ? "MODERATE" : "SAFE";
    shieldScore.textContent = `${score}%`;
    shieldFill.style.width = `${score}%`;
    shieldSev.className = sev === "SAFE" ? "pill pill-emerald" : sev === "MODERATE" ? "pill pill-indigo" : "pill pill-crimson";
    shieldSev.textContent = sev;
    shieldTokens.innerHTML = hits.length
      ? hits.map((t) => `<span class="token-pill">${t}</span>`).join("")
      : '<span class="pill pill-emerald">No toxic tokens detected</span>';
  }

  document.querySelectorAll("[data-sample]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-sample]").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      shieldIn.value = samples[btn.dataset.sample];
      runShield(shieldIn.value);
    });
  });

  document.getElementById("btn-shield-run").addEventListener("click", () => runShield(shieldIn.value));
  runShield(shieldIn.value);
})();
