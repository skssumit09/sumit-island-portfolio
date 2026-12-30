/* ==========================================================
   SUMIT KUMAR SHARMA — PLAYABLE HIMALAYAN ISLAND PORTFOLIO
   Features: Bike Riding (B), Himalayan Peaks & Prayer Flags,
   Road-Trip Boombox & 2 Tracks, Day/Sunset/Night, 6 Orbs,
   Guide NPC, Campfire, Pier Boat, Slimes, Sheep, Mini-map
   ========================================================== */

let themeIdx = 0;
let islandWeather = "clear";
const weatherPill = document.getElementById("weatherPill");
const timeBtnInit = document.getElementById("timeBtn");
(() => {
  const hr = new Date().getHours() + new Date().getMinutes() / 60;
  themeIdx = (hr >= 17 && hr < 19.5) ? 1 : (hr >= 19.5 || hr < 6) ? 2 : 0;
  if (timeBtnInit) timeBtnInit.textContent = THEMES[themeIdx].label;
})();

const weatherDrops = Array.from({ length: 72 }, (_, i) => ({
  x: (i * 197) % 1440,
  y: (i * 131) % 960,
  s: 0.75 + (i % 5) * 0.18,
  p: i * 0.7
}));
function setIslandWeather(mode, jumpToIsland = false) {
  islandWeather = mode;
  idleTimer = 0;
  if (weatherPill) {
    if (mode === "clear") weatherPill.hidden = true;
    else { weatherPill.textContent = WEATHER_LABELS[mode]; weatherPill.hidden = false; }
  }
  if (mode === "festival" && themeIdx !== 2) { themeIdx = 2; timeBtn.textContent = THEMES[themeIdx].label; }
  if (mode === "coffee" && themeIdx === 2) { themeIdx = 0; timeBtn.textContent = THEMES[themeIdx].label; }
  if (typeof syncAmbientAudio === "function") syncAmbientAudio();
  if (jumpToIsland) {
    closeModal();
    if (islandView.hidden) { standardView.hidden = true; islandView.hidden = false; document.body.className = "mode-island"; resizeCanvas(); }
  }
  showUiToast(mode === "clear" ? "Weather cleared" : `Island mood: ${mode.toUpperCase()} (stay idle 10s!)`);
}
if (weatherPill) weatherPill.addEventListener("click", () => setIslandWeather("clear"));

const simState = { step: 0, csat: 78, conv: 0, tat: 0, picked: null, correct: 0 };
function resetSim() { simState.step = 0; simState.csat = 78; simState.conv = 0; simState.tat = 0; simState.picked = null; simState.correct = 0; }
function renderSimulator() {
  modalRoomLabel.textContent = "9-CENTER OPS SIMULATOR";
  const csatPct = Math.min(100, Math.max(0, simState.csat));
  const convLabel = `${simState.conv >= 0 ? "+" : ""}${simState.conv}%`;
  const tatLabel = `${simState.tat <= 0 ? "" : "+"}${simState.tat}%`;
  const metersHtml = `
    <div class="sim-meters">
      <div class="sim-meter"><span>CSAT Score</span><strong>${csatPct}%</strong><div class="sim-bar"><i class="${csatPct >= 90 ? "good" : csatPct < 75 ? "warn" : ""}" style="width:${csatPct}%"></i></div></div>
      <div class="sim-meter"><span>Conv / Health</span><strong>${convLabel}</strong><div class="sim-bar"><i class="${simState.conv >= 12 ? "good" : ""}" style="width:${Math.min(100, Math.max(8, 35 + simState.conv * 3))}%"></i></div></div>
      <div class="sim-meter"><span>Reporting TAT</span><strong>${tatLabel}</strong><div class="sim-bar"><i class="${simState.tat <= -20 ? "good" : simState.tat > 0 ? "warn" : ""}" style="width:${Math.min(100, Math.max(10, 60 + simState.tat * 1.4))}%"></i></div></div>
    </div>
  `;
  if (simState.step >= SIM_ROUNDS.length) {
    modalBody.innerHTML = `
      <div class="modal-head-split" style="margin-bottom:1.1rem">
        <div><span class="editorial-eyebrow">Simulation Complete</span><h2>You matched ${simState.correct}/3 Sumit decisions.</h2></div>
        <p>Here is how your simulated run compares against verified PhysicsWallah regional benchmarks.</p>
      </div>
      ${metersHtml}
      <div class="sim-result-grid">
        <div class="sim-res-cell"><span>Actual PW CSAT</span><strong>95%+</strong></div>
        <div class="sim-res-cell"><span>Actual Conv / Health</span><strong>+15%</strong></div>
        <div class="sim-res-cell"><span>Actual Reporting TAT</span><strong>−30%</strong></div>
      </div>
      <div class="btn-row">
        <button type="button" class="solid-btn" id="simRestartBtn">Play Again</button>
        <button type="button" class="outline-btn" id="simToImpactBtn">Inspect Real Initiatives →</button>
      </div>
    `;
    document.getElementById("simRestartBtn").addEventListener("click", () => { resetSim(); renderSimulator(); });
    document.getElementById("simToImpactBtn").addEventListener("click", () => openRoom("impact"));
    return;
  }
  const r = SIM_ROUNDS[simState.step];
  modalBody.innerHTML = `
    <div class="modal-head-split" style="margin-bottom:1rem">
      <div><span class="editorial-eyebrow">Interactive Case Challenge</span><h2>9-Center Ops Crisis Simulator</h2></div>
      <p>Experience the daily trade-offs across student retention, P&amp;L discipline, and reporting speed.</p>
    </div>
    ${metersHtml}
    <div class="sim-stage">
      <span class="sim-step-tag">${r.step}</span>
      <h3>${r.title}</h3>
      <p>${r.desc}</p>
      ${simState.picked === null ? `
        <div class="sim-options">
          ${r.options.map((o, idx) => `<button type="button" class="sim-opt" data-sim-opt="${idx}"><strong>${o.label}</strong><span>${o.sub}</span></button>`).join("")}
        </div>
      ` : `
        <div class="sim-feedback">
          <strong>${r.options[simState.picked].ok ? "✓ Strong operational call!" : "Trade-off spotted"}</strong>
          ${r.options[simState.picked].note}
        </div>
        <div class="btn-row" style="margin-top:1rem">
          <button type="button" class="solid-btn" id="simNextBtn">${simState.step === SIM_ROUNDS.length - 1 ? "See Final Benchmark →" : "Next Crisis →"}</button>
        </div>
      `}
    </div>
  `;
  modalBody.querySelectorAll("[data-sim-opt]").forEach((btn) => btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.simOpt), opt = r.options[idx];
    simState.picked = idx;
    simState.csat = Math.min(100, Math.max(40, simState.csat + opt.dCsat));
    simState.conv += opt.dConv;
    simState.tat += opt.dTat;
    if (opt.ok) simState.correct++;
    renderSimulator();
  }));
  const nextBtn = document.getElementById("simNextBtn");
  if (nextBtn) nextBtn.addEventListener("click", () => { simState.step++; simState.picked = null; renderSimulator(); });
}

const VISITED_KEY = "sumit_visited_rooms", BADGES_KEY = "sumit_collected_badges";
const loadSavedList = (k) => { try { const v = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
const saveList = (k, arr) => { try { localStorage.setItem(k, JSON.stringify(arr)); } catch {} };
const visitedRooms = new Set(loadSavedList(VISITED_KEY));
let currentRoom = null, currentSubItem = null, pendingRoom = null, guideTipIdx = 0, campfireLit = true, toastClearTimer = null;
const islandView = document.getElementById("islandView"), standardView = document.getElementById("standardView");
const roomModal = document.getElementById("roomModal"), modalBody = document.getElementById("modalBody");
const modalRoomLabel = document.getElementById("modalRoomLabel"), modalBackBtn = document.getElementById("modalBackBtn");
const progressText = document.getElementById("progressText"), orbText = document.getElementById("orbText");
const worldToast = document.getElementById("worldToast"), uiToast = document.getElementById("uiToast");

let uiToastTimer;
function showUiToast(msg) { uiToast.textContent = msg; uiToast.classList.add("show"); clearTimeout(uiToastTimer); uiToastTimer = setTimeout(() => uiToast.classList.remove("show"), 2000); }

let audioCtx = null, musicInterval = null, musicOn = false, noteIdx = 0, trackIdx = 0;
const melodies = [
  { name: "Mountain Breeze", notes: [261.6, 329.6, 392.0, 523.2, 392.0, 329.6, 293.7, 349.2], tempo: 460 },
  { name: "Highway Cruise", notes: [293.7, 369.9, 440.0, 587.3, 493.9, 440.0, 369.9, 329.6], tempo: 390 }
];
let ambientSrc = null, ambientGain = null;
function stopAmbientAudio() {
  if (ambientSrc) { try { ambientSrc.stop(); } catch {} ambientSrc = null; }
  ambientGain = null;
}
function syncAmbientAudio() {
  stopAmbientAudio();
  if (!musicOn || (islandWeather !== "rain" && islandWeather !== "snow")) return;
  ensureAudio();
  if (!audioCtx || audioCtx.state !== "running" || typeof audioCtx.createBuffer !== "function") return;
  const len = audioCtx.sampleRate * 2, buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; data[i] = islandWeather === "rain" ? w * 0.55 : (last = (last + 0.04 * w) / 1.04) * 2.2; }
  const src = audioCtx.createBufferSource(); src.buffer = buf; src.loop = true;
  const filter = audioCtx.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = islandWeather === "rain" ? 1350 : 420;
  const gain = audioCtx.createGain(); gain.gain.value = islandWeather === "rain" ? 0.045 : 0.06;
  src.connect(filter).connect(gain).connect(audioCtx.destination); src.start();
  ambientSrc = src; ambientGain = gain;
}
function ensureAudio() { if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === "suspended") audioCtx.resume(); }
function playTone(freq, dur = 0.2, vol = 0.032, type = "triangle") {
  if (!audioCtx || audioCtx.state !== "running") return;
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = type; osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
  osc.connect(gain).connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + dur);
}
function sfxPickup() { ensureAudio(); if (!musicOn) return; playTone(523.2, 0.14, 0.045, "sine"); setTimeout(() => playTone(659.2, 0.14, 0.045, "sine"), 75); setTimeout(() => playTone(783.9, 0.24, 0.05, "sine"), 150); }
function sfxFanfare() { if (!musicOn) return; [523.2, 659.2, 783.9, 1046.5].forEach((f, i) => setTimeout(() => playTone(f, 0.3, 0.055, "triangle"), i * 110)); }
function sfxDoor() { if (!musicOn) return; playTone(392, 0.12, 0.035); setTimeout(() => playTone(523.2, 0.18, 0.04), 80); }

const orbs = [
  { id: "o1", x: 245, y: 350, label: "Himalayas — Favorite Escape", short: "Himalayas", collected: false },
  { id: "o2", x: 720, y: 315, label: "Open Road — Bike Riding", short: "Open Road", collected: false },
  { id: "o3", x: 1195, y: 355, label: "Road-Trip Playlist", short: "Playlist", collected: false },
  { id: "o4", x: 255, y: 585, label: "Mountain Chai Stop", short: "Chai Stop", collected: false },
  { id: "o5", x: 1185, y: 585, label: "5 Languages Spoken", short: "5 Langs", collected: false },
  { id: "o6", x: 720, y: 745, label: "MBA '27 — Lifelong Learner", short: "MBA '27", collected: false }
];
const savedBadges = new Set(loadSavedList(BADGES_KEY));
orbs.forEach((o) => { if (savedBadges.has(o.id)) o.collected = true; });
const getCollectedCount = () => orbs.filter((o) => o.collected).length;
function updateProgress() {
  saveList(VISITED_KEY, [...visitedRooms]);
  saveList(BADGES_KEY, orbs.filter((o) => o.collected).map((o) => o.id));
  progressText.textContent = `${visitedRooms.size}/4 rooms`; orbText.textContent = `★ ${getCollectedCount()}/6 badges`;
  document.querySelectorAll(".world-label-btn").forEach((b) => b.classList.toggle("visited", visitedRooms.has(b.dataset.room)));
}
updateProgress();

const SPRITES = {};
function drawPixelPortrait(targetCtx, x, y, scale, bob = 0, cheer = false, facing = 1, idleMood = null) {
  const img = SPRITES.player_portrait || null;
  if (img && img.complete && img.naturalWidth > 0) {
    const size = Math.round(scale * 24.5);
    targetCtx.save();
    targetCtx.imageSmoothingEnabled = true;
    targetCtx.imageSmoothingQuality = "high";
    targetCtx.translate(Math.round(x), Math.round(y + bob * scale));
    if (facing < 0) targetCtx.scale(-1, 1);
    targetCtx.drawImage(img, -size / 2, -size * 0.54, size, size);
    targetCtx.restore();
    return;
  }
  // Minimal fallback while player_portrait.webp loads
  const s = scale, f = facing < 0 ? -1 : 1;
  const p = (cx, cy, w, h, color) => { targetCtx.fillStyle = color; targetCtx.fillRect(Math.round(x + (f < 0 ? -(cx + w) : cx) * s), Math.round(y + (cy + bob) * s), Math.max(1, Math.ceil(w * s)), Math.max(1, Math.ceil(h * s))); };
  p(-4.5, -11.5, 9, 4, "#1b1411"); p(-4, -8, 8, 6, "#e0a97e"); p(-5, -2, 10, 7, "#1e3a8a"); p(-1.5, -2, 3, 6, "#fff8e6"); p(-0.6, -1, 1.2, 4.5, "#d95b48");
}
function redrawAllPortraits() {
  const mc = document.getElementById("miniPortrait");
  if (mc) { const c = mc.getContext("2d"); c.clearRect(0, 0, mc.width, mc.height); c.imageSmoothingEnabled = true; drawPixelPortrait(c, mc.width / 2, mc.height * 0.58, 1.38); }
  const sp = document.getElementById("stdPortrait");
  if (sp) { const c = sp.getContext("2d"); c.clearRect(0, 0, sp.width, sp.height); c.imageSmoothingEnabled = true; drawPixelPortrait(c, sp.width / 2, sp.height * 0.56, 5.2); }
  const ap = document.getElementById("aboutPortrait");
  if (ap) { const c = ap.getContext("2d"); c.clearRect(0, 0, ap.width, ap.height); c.imageSmoothingEnabled = true; drawPixelPortrait(c, ap.width / 2, ap.height * 0.56, 5.2); }
}
function drawSnowflakeCrystal(x, y, r, rot, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#f4faff";
  ctx.lineWidth = Math.max(1.1, r * 0.16);
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    const ca = Math.cos(a), sa = Math.sin(a);
    ctx.moveTo(0, 0);
    ctx.lineTo(ca * r, sa * r);
    // delicate side crystals
    const bx = ca * r * 0.62, by = sa * r * 0.62;
    const a1 = a + 0.52, a2 = a - 0.52, sr = r * 0.34;
    ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a1) * sr, by + Math.sin(a1) * sr);
    ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a2) * sr, by + Math.sin(a2) * sr);
  }
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawLuminousRainbow(cx, cy, outerR, time, alpha = 1) {
  const pulse = 1 + Math.sin(time * 0.9) * 0.03;
  ctx.save();
  // Soft atmospheric mist clouds where rainbow legs meet the island/meadow
  const drawMist = (mx, my, mr) => {
    const mg = ctx.createRadialGradient(mx, my, 4, mx, my, mr);
    mg.addColorStop(0, `rgba(255,255,255,${0.42 * alpha})`);
    mg.addColorStop(0.5, `rgba(220,242,255,${0.18 * alpha})`);
    mg.addColorStop(1, "rgba(220,242,255,0)");
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
  };
  const arcStart = Math.PI * 1.03, arcEnd = Math.PI * 1.97;
  // Primary luminous spectral arc using radial gradient (smooth photographic blend!)
  const bandW = 58;
  const innerR = outerR - bandW;
  const rg = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
  rg.addColorStop(0.00, "rgba(138, 92, 246, 0)");
  rg.addColorStop(0.08, `rgba(148, 86, 255, ${0.42 * pulse * alpha})`);
  rg.addColorStop(0.24, `rgba(72, 130, 255, ${0.48 * pulse * alpha})`);
  rg.addColorStop(0.40, `rgba(52, 209, 224, ${0.46 * pulse * alpha})`);
  rg.addColorStop(0.56, `rgba(88, 224, 128, ${0.48 * pulse * alpha})`);
  rg.addColorStop(0.72, `rgba(255, 226, 82, ${0.52 * pulse * alpha})`);
  rg.addColorStop(0.86, `rgba(255, 148, 66, ${0.50 * pulse * alpha})`);
  rg.addColorStop(0.95, `rgba(255, 78, 92, ${0.46 * pulse * alpha})`);
  rg.addColorStop(1.00, "rgba(255, 78, 92, 0)");
  ctx.globalCompositeOperation = "screen";
  ctx.strokeStyle = rg;
  ctx.lineWidth = bandW;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(cx, cy, innerR + bandW / 2, arcStart, arcEnd);
  ctx.stroke();

  // Secondary fainter outer inverted rainbow (real optical phenomenon!)
  const outer2R = outerR + 68, band2W = 36, inner2R = outer2R - band2W;
  const rg2 = ctx.createRadialGradient(cx, cy, inner2R, cx, cy, outer2R);
  rg2.addColorStop(0.00, "rgba(255, 78, 92, 0)");
  rg2.addColorStop(0.15, `rgba(255, 100, 100, ${0.18 * alpha})`);
  rg2.addColorStop(0.42, `rgba(255, 224, 100, ${0.18 * alpha})`);
  rg2.addColorStop(0.68, `rgba(92, 214, 180, ${0.16 * alpha})`);
  rg2.addColorStop(0.88, `rgba(138, 108, 255, ${0.16 * alpha})`);
  rg2.addColorStop(1.00, "rgba(138, 108, 255, 0)");
  ctx.strokeStyle = rg2;
  ctx.lineWidth = band2W;
  ctx.beginPath();
  ctx.arc(cx, cy, inner2R + band2W / 2, arcStart, arcEnd);
  ctx.stroke();

  ctx.globalCompositeOperation = "source-over";
  drawMist(cx - (outerR - bandW / 2), cy - 30, 88);
  drawMist(cx + (outerR - bandW / 2), cy - 30, 88);
  ctx.restore();
}

function renderAnalyticsLab(filter = "ALL") {
  modalRoomLabel.textContent = "ANALYTICS MINI-LAB";
  const showFunnel = filter === "ALL" || filter === "FUNNEL";
  const showTat = filter === "ALL" || filter === "EFFICIENCY";
  const showCsat = filter === "ALL" || filter === "RETENTION";
  const funnelBars = ANALYTICS_DEMO.funnel.map((d, i) => {
    const gx = 36 + i * 74, bh = d.before * 4.2, ah = d.after * 4.2;
    return `<rect x="${gx}" y="${130 - bh}" width="22" height="${bh}" fill="#b9c5d0" stroke="#172018" stroke-width="1"/><rect x="${gx + 25}" y="${130 - ah}" width="22" height="${ah}" fill="#3159c7" stroke="#172018" stroke-width="1"/><text x="${gx + 11}" y="${125 - bh}" font-size="9" text-anchor="middle" fill="#172018">${d.before}%</text><text x="${gx + 36}" y="${125 - ah}" font-size="9" font-weight="bold" text-anchor="middle" fill="#3159c7">${d.after}%</text><text x="${gx + 24}" y="146" font-size="10" text-anchor="middle" fill="#172018">${d.label}</text>`;
  }).join("");
  const tatRows = ANALYTICS_DEMO.tat.map((r) => {
    const bw = Math.round((r.before / 120) * 100), aw = Math.round((r.after / 120) * 100);
    return `<div class="lab-tat-row"><div class="lab-tat-head"><span>${r.label}</span><span>${r.before}m → <strong style="color:#1e9e63">${r.after}m</strong></span></div><div class="lab-tat-bars"><div class="lab-tat-bar" style="width:${bw}%;background:#d8cfc0"></div><div class="lab-tat-bar" style="width:${aw}%;background:#1e9e63"></div></div></div>`;
  }).join("");
  const pts = ANALYTICS_DEMO.csatTrend.map((v, i) => ({ x: 40 + i * 68, y: 120 - (v - 82) * 6.2, v }));
  const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const csatDots = pts.map((p, i) => `<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="${p.v >= 95 ? "#1e9e63" : "#3159c7"}" stroke="#fff" stroke-width="1.5"/><text x="${p.x}" y="${p.y - 9}" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#172018">${p.v}%</text><text x="${p.x}" y="138" font-size="9.5" text-anchor="middle" fill="#596158">W${i + 1}</text>`).join("");
  modalBody.innerHTML = `<div class="modal-head-split" style="margin-bottom:1rem"><div><span class="editorial-eyebrow">Interactive BI Snapshot</span><h2>Analytics Mini-Lab</h2></div><p>Clean SVG dashboards demonstrating funnel diagnostics, reporting automation, and CSAT retention tracking.</p></div><div class="atlas-toolbar">${["ALL", "FUNNEL", "EFFICIENCY", "RETENTION"].map((k) => `<button type="button" class="atlas-filter${filter === k ? " active" : ""}" data-lab-filter="${k}">${k}</button>`).join("")}</div><div class="lab-grid">${showFunnel ? `<div class="lab-card"><h3>Lead → Enrollment Conversion</h3><p class="lab-sub">Before vs After Funnel Audits (+15% Benchmark)</p><svg class="lab-svg" viewBox="0 0 340 156" role="img" aria-label="Bar chart showing conversion uplift across 4 regions"><line x1="24" y1="130" x2="332" y2="130" stroke="#172018" stroke-width="1.5"/>${funnelBars}</svg><div class="lab-legend"><span><i style="background:#b9c5d0"></i>Before</span><span><i style="background:#3159c7"></i>After Coaching</span></div></div>` : ""}${showTat ? `<div class="lab-card"><h3>Reporting TAT (Minutes)</h3><p class="lab-sub">Manual Sheets vs Automated MIS (−30% Benchmark)</p>${tatRows}<div class="lab-legend"><span><i style="background:#d8cfc0"></i>Manual</span><span><i style="background:#1e9e63"></i>Automated GSheets + AI</span></div></div>` : ""}${showCsat ? `<div class="lab-card wide"><h3>8-Week CSAT &amp; Batch Health Trend</h3><p class="lab-sub">Consistent weekly academic + ops review cadence (95%+ Target)</p><svg class="lab-svg" viewBox="0 0 560 150" role="img" aria-label="Line chart showing CSAT climbing from 86% to 96%"><line x1="26" y1="39.4" x2="536" y2="39.4" stroke="#1e9e63" stroke-dasharray="4 4" stroke-width="1.2"/><text x="538" y="36" font-size="8.5" text-anchor="end" fill="#1e9e63">95% SLA</text><path d="${lineD}" fill="none" stroke="#3159c7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${csatDots}</svg></div>` : ""}</div><div class="lab-projects">${(ANALYTICS_DEMO.projects || []).map((pr) => `<article class="lab-proj-card"><span class="lab-proj-tag">${pr.tag}</span><h4>${pr.title}</h4><span class="lab-proj-tools">${pr.tools}</span><p><strong>Objective:</strong> ${pr.objective}</p><p><strong>Finding:</strong> ${pr.finding}</p><p><strong>Action:</strong> ${pr.rec}</p></article>`).join("")}</div><p class="lab-note">NOTE: ${ANALYTICS_DEMO.note}</p>`;
  modalBody.querySelectorAll("[data-lab-filter]").forEach((btn) => btn.addEventListener("click", () => renderAnalyticsLab(btn.dataset.labFilter)));
}

let lastFocusedEl = null;
function openRoom(roomKey, subItem = null) {
  if (roomModal.hidden) lastFocusedEl = document.activeElement;
  currentRoom = roomKey; currentSubItem = subItem;
  if (!["travel", "simulator", "analytics"].includes(roomKey)) visitedRooms.add(roomKey);
  updateProgress(); sfxDoor(); modalBackBtn.hidden = !subItem;
  if (roomKey === "simulator") {
    resetSim();
    renderSimulator();
    roomModal.hidden = false;
    return;
  }
  if (roomKey === "analytics") {
    renderAnalyticsLab("ALL");
    roomModal.hidden = false;
    return;
  }
  if (roomKey === "impact") {
    if (subItem) {
      modalRoomLabel.textContent = `IMPACT / ${subItem.title.toUpperCase()}`;
      modalBody.innerHTML = `<div class="detail-hero"><div><span class="editorial-eyebrow">${subItem.category} · ${subItem.year}</span><h2>${subItem.title}</h2><p style="margin:0;color:var(--sage-muted);max-width:60ch">${subItem.summary}</p></div><div class="detail-badge ${subItem.tone}">${subItem.code}</div></div><div class="meta-strip-3"><div><h4>What</h4><p>${subItem.what}</p></div><div><h4>Why</h4><p>${subItem.why}</p></div><div><h4>Timeline</h4><p>${subItem.timeline}</p></div></div><div class="detail-split-2"><div><span class="editorial-eyebrow">Key Decisions &amp; Execution</span>${subItem.decisions.map((d, i) => `<div class="decision-row"><span class="decision-num">0${i + 1}</span><p>${d}</p></div>`).join("")}</div><aside class="callout-box"><h4>Honest Takeaway</h4><p>${subItem.note}</p></aside></div>`;
    } else {
      modalRoomLabel.textContent = "IMPACT CITADEL";
      modalBody.innerHTML = `<div class="modal-head-split"><div><span class="editorial-eyebrow">01 / Key Initiatives &amp; Outcomes</span><h2>Real impact built in the field.</h2></div><p>Click any initiative card to inspect the context, key decisions, and honest operational takeaway.</p></div><div class="ed-grid-4">${PROFILE.impactCards.map((c) => `<button type="button" class="ed-card ${c.tone}" data-impact="${c.slug}"><div class="ed-card-meta"><span>${c.category}</span><span>${c.year}</span></div><div class="ed-monogram">${c.code}</div><h3>${c.title}</h3><p>${c.summary}</p><div class="ed-card-foot"><span>${c.stack}</span><span>↗</span></div></button>`).join("")}</div><div class="sim-banner"><div><strong>Try the 9-Center Ops Crisis Simulator</strong><span>3 quick scenarios based on real PW bottlenecks — see how your decisions move CSAT, conversion &amp; TAT.</span></div><button type="button" class="solid-btn" id="openSimFromImpact">Launch Simulator →</button></div><hr class="ed-divider" /><div class="ed-sub-head"><span class="editorial-eyebrow" style="margin:0">Additional Highlights</span><a href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer" style="font-family:var(--mono);font-size:0.74rem;font-weight:700;color:var(--blue)">LinkedIn ↗</a></div><div class="ed-grid-3">${PROFILE.impactMini.map((m) => `<div class="ed-mini-card"><span>${m.metric}</span><h4>${m.title}</h4><p>${m.desc}</p></div>`).join("")}</div>`;
      modalBody.querySelectorAll("[data-impact]").forEach((btn) => btn.addEventListener("click", () => openRoom("impact", PROFILE.impactCards.find((x) => x.slug === btn.dataset.impact))));
      const simLaunch = document.getElementById("openSimFromImpact");
      if (simLaunch) simLaunch.addEventListener("click", () => openRoom("simulator"));
    }
  }
  if (roomKey === "experience") {
    if (subItem) {
      modalRoomLabel.textContent = `EXPERIENCE / ${subItem.company.toUpperCase()}`;
      modalBody.innerHTML = `<div class="detail-hero"><div><span class="editorial-eyebrow">${subItem.dates} · ${subItem.location}</span><h2>${subItem.role}</h2><p style="margin:0;color:var(--blue);font-family:var(--serif);font-style:italic;font-size:1.25rem">${subItem.company}</p></div></div><div><span class="editorial-eyebrow">Responsibilities &amp; Impact</span>${subItem.bullets.map((b, i) => `<div class="decision-row"><span class="decision-num">0${i + 1}</span><p>${b}</p></div>`).join("")}</div>`;
    } else {
      modalRoomLabel.textContent = "EXPERIENCE HALL";
      modalBody.innerHTML = `<div class="modal-head-split"><div><span class="editorial-eyebrow">02 / Career History</span><h2>4+ years leading EdTech ops.</h2></div><p>From frontline sales &amp; customer relationships to multi-center regional management and 74+ member programs.</p></div><div class="ed-grid-4">${PROFILE.experienceCards.map((e, i) => `<button type="button" class="ed-card ${e.tone}" data-exp="${i}"><div class="ed-card-meta"><span>${e.dates}</span><span>${e.location}</span></div><h3>${e.company}</h3><p class="ed-role-serif">${e.role}</p><p>${e.summary}</p><div class="ed-card-foot"><span>OPEN DETAIL</span><span>↗</span></div></button>`).join("")}<div class="ed-card tone-sage"><div class="ed-card-meta"><span>2025 – 2027</span><span>EDUCATION</span></div><h3>Manipal University Jaipur</h3><p class="ed-role-serif">MBA Candidate</p><p>Focusing on Project Management &amp; Data Analytics alongside full-time regional leadership.</p><div class="ed-card-foot"><span>B.COM '20 · BBMKU</span><span>★</span></div></div></div><hr class="ed-divider" /><span class="editorial-eyebrow">Earlier Roles &amp; Foundation (2015 – 2025)</span><div class="ed-grid-3">${PROFILE.earlierRoles.map((r) => `<div class="ed-mini-card"><span>${r.dates}</span><h4>${r.role}</h4><p><strong>${r.company}</strong> — ${r.desc}</p></div>`).join("")}</div><hr class="ed-divider" /><div class="ed-sub-head"><span class="editorial-eyebrow" style="margin:0">What Teammates Say (6 Recommendations on LinkedIn)</span><a href="${PROFILE.linkedin}details/recommendations/" target="_blank" rel="noopener noreferrer" style="font-family:var(--mono);font-size:0.72rem;font-weight:700;color:var(--blue)">All 6 ↗</a></div><div class="rec-grid">${PROFILE.recommendations.map((rec) => `<blockquote class="rec-card"><p class="rec-quote">“${rec.quote}”</p><footer class="rec-author"><strong>${rec.author}</strong>${rec.role}</footer></blockquote>`).join("")}</div>`;
      modalBody.querySelectorAll("[data-exp]").forEach((btn) => btn.addEventListener("click", () => openRoom("experience", PROFILE.experienceCards[Number(btn.dataset.exp)])));
    }
  }
  if (roomKey === "credentials") {
    modalRoomLabel.textContent = "CREDENTIALS TOWER";
    modalBody.innerHTML = `<div class="resume-head"><div><span class="editorial-eyebrow">03 / Education, Skills &amp; Certifications</span><h2>Resume &amp; Credentials</h2></div><div class="btn-row"><a class="solid-btn" href="${PROFILE.resumePdf}" download="Sumit_Kumar_Sharma_Resume.pdf">Download PDF ↓</a><a class="outline-btn" href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><button type="button" class="outline-btn" id="modalPrintBtn">Print View</button></div></div><div class="meta-strip-3" style="grid-template-columns: 1fr 1fr;">${PROFILE.education.map((ed) => `<div><h4>${ed.dates}</h4><p><strong>${ed.school}</strong><br/>${ed.degree}</p></div>`).join("")}</div>      <span class="editorial-eyebrow">Core Skills (94 listed on LinkedIn)</span><div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:1.6rem;">${PROFILE.skills.map((s) => `<span style="font-family:var(--mono);font-size:0.74rem;padding:0.32rem 0.65rem;border:1px solid var(--ink);background:var(--paper-bright);">${s}</span>`).join("")}</div><span class="editorial-eyebrow">12 Certifications (10 with Verify Links)</span><div class="cert-grid">${PROFILE.certifications.map((c) => `<div class="cert-tile"><h4>${c.title}</h4><span>${c.issuer} · ${c.date}</span>${c.url ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer">Verify credential ↗</a>` : ""}</div>`).join("")}</div>`;
    document.getElementById("modalPrintBtn").addEventListener("click", () => window.print());
  }
  if (roomKey === "travel") {
    modalRoomLabel.textContent = "INDIA TRAVEL ATLAS";
    const regions = ["ALL", "NORTH", "SOUTH", "EAST", "WEST", "NORTHEAST"];
    let viewMode = "cards", activeRegion = "ALL", selectedState = PROFILE.travelAtlas[1];
    const renderAtlasCards = (region) => {
      const list = region === "ALL" ? PROFILE.travelAtlas : PROFILE.travelAtlas.filter((t) => t.region === region);
      return list.map((t) => `<article class="atlas-card fx-${t.key} ${t.tone}" tabindex="0"><div class="atlas-fx" aria-hidden="true">${t.particles.map((sym, i) => `<span class="fx-p p${i + 1}">${sym}</span>`).join("")}</div><div class="atlas-head"><span class="atlas-region">${t.region}</span><span class="atlas-stamp">${t.count} ${t.count === 1 ? "CITY" : "CITIES"}</span></div><h3>${t.state}</h3><div class="atlas-cities">${t.cities.map((c) => `<span class="atlas-chip">${c}</span>`).join("")}</div>${t.weather ? `<button type="button" class="atlas-weather-btn" data-weather="${t.weather}">✦ ${t.weatherLabel}</button>` : ""}<div class="atlas-mood">✦ ${t.mood}</div></article>`).join("");
    };
    const renderAtlas = () => {
      const blr = { x: 156.0, y: 387.8 }, jhHub = { x: 264.8, y: 230.1 };
      const routeArcs = PROFILE.travelAtlas.map((t) => {
        const hub = (t.region === "SOUTH" || t.region === "WEST") ? blr : jhHub;
        if (Math.hypot(t.mapX - hub.x, t.mapY - hub.y) < 12) return "";
        const mx = (hub.x + t.mapX) / 2, my = (hub.y + t.mapY) / 2 - 22;
        return `<path class="map-arc" d="M${hub.x},${hub.y} Q${mx},${my} ${t.mapX},${t.mapY}" />`;
      }).join("");
      modalBody.innerHTML = `<div class="modal-head-split" style="margin-bottom:1rem"><div><span class="editorial-eyebrow">05 / Interactive Travel Footprint</span><h2>30 cities across 13 States &amp; UTs.</h2></div><p>Switch between animated <strong>Passport Cards</strong> and the interactive <strong>India Pin Map</strong> with travel arcs from Bengaluru &amp; Jharkhand.</p></div><div class="atlas-view-bar"><div class="atlas-view-toggle" role="group" aria-label="Atlas view mode"><button type="button" class="${viewMode === "cards" ? "active" : ""}" data-atlas-view="cards">Cards View</button><button type="button" class="${viewMode === "map" ? "active" : ""}" data-atlas-view="map">Map View</button></div>${viewMode === "cards" ? `<div class="atlas-toolbar" style="margin:0">${regions.map((r) => `<button type="button" class="atlas-filter${activeRegion === r ? " active" : ""}" data-region="${r}">${r}${r === "ALL" ? " (13)" : ""}</button>`).join("")}</div>` : `<span class="std-role">Hover or click any pin</span>`}</div>${viewMode === "cards" ? `<div class="atlas-grid" id="atlasGrid">${renderAtlasCards(activeRegion)}</div>` : `<div class="india-map-wrap"><div class="india-map-box"><div class="india-map-stage"><div class="map-tooltip" id="mapTooltip" hidden></div><img class="india-map-base" src="assets/india-map.svg" alt="Map of India highlighting 13 visited states and union territories" /><svg class="india-map-pins" viewBox="0 0 456 504" role="img" aria-label="Interactive pins for 13 visited states and union territories">${routeArcs}${PROFILE.travelAtlas.map((t) => `<g class="map-pin${selectedState.key === t.key ? " active" : ""}" data-pin="${t.key}" data-tip="${t.state} · ${t.count} ${t.count === 1 ? "city" : "cities"}" transform="translate(${t.mapX},${t.mapY})"><circle r="11" fill="rgba(255,248,216,0.48)"/><circle class="pin-core" r="${selectedState.key === t.key ? 7.5 : 5.5}" fill="${selectedState.key === t.key ? "#e27d67" : "#3159c7"}" stroke="#fff" stroke-width="2"/><title>${t.state} (${t.count} ${t.count === 1 ? "city" : "cities"})</title></g>`).join("")}</svg></div></div><aside class="map-detail"><span class="atlas-region">${selectedState.region} · ${selectedState.count} ${selectedState.count === 1 ? "CITY" : "CITIES"}</span><h3>${selectedState.state}</h3><div class="atlas-cities">${selectedState.cities.map((c) => `<span class="atlas-chip">${c}</span>`).join("")}</div><p style="margin:0;color:var(--sage-muted);font-size:0.88rem">Signature mood: <strong>${selectedState.mood}</strong></p>${selectedState.weather ? `<button type="button" class="solid-btn" data-weather="${selectedState.weather}">✦ ${selectedState.weatherLabel}</button>` : ""}</aside></div>`}`;
      modalBody.querySelectorAll("[data-atlas-view]").forEach((b) => b.addEventListener("click", () => { viewMode = b.dataset.atlasView; renderAtlas(); }));
      modalBody.querySelectorAll("[data-region]").forEach((b) => b.addEventListener("click", () => { activeRegion = b.dataset.region; renderAtlas(); }));
      const tipEl = document.getElementById("mapTooltip");
      modalBody.querySelectorAll("[data-pin]").forEach((p) => {
        p.addEventListener("click", () => { selectedState = PROFILE.travelAtlas.find((t) => t.key === p.dataset.pin) || selectedState; renderAtlas(); });
        p.addEventListener("pointerenter", () => { if (tipEl) { tipEl.textContent = p.dataset.tip; tipEl.hidden = false; } });
        p.addEventListener("pointerleave", () => { if (tipEl) tipEl.hidden = true; });
      });
      modalBody.querySelectorAll("[data-weather]").forEach((wb) => wb.addEventListener("click", (e) => { e.stopPropagation(); setIslandWeather(wb.dataset.weather, true); }));
    };
    renderAtlas();
  }
  if (roomKey === "about") {
    modalRoomLabel.textContent = "ABOUT COTTAGE";
    modalBody.innerHTML = `<div class="about-split"><div class="portrait-frame"><canvas id="aboutPortrait" width="128" height="128"></canvas></div><div class="about-copy"><span class="editorial-eyebrow">04 / About Me</span><h2>I turn chaotic operations into predictable student success.</h2><p>I'm <strong>Sumit Kumar Sharma</strong> — an <strong>AI-native</strong> Sales, Operations &amp; Program Management leader currently serving as <strong>Senior Business Development Executive at IQOL Technologies (AllDoors)</strong> (previously Pin Click &amp; PhysicsWallah) and pursuing an MBA at <strong>Manipal University Jaipur (2025–2027)</strong>. I use <strong>Claude, ChatGPT &amp; Notion AI</strong> daily to amplify execution across operations, retention, and team coaching.</p><div class="passions-row"><span class="passion-pill">Bike Riding</span><span class="passion-pill">Himalayas &amp; Travel</span><span class="passion-pill">Music &amp; Road Trips</span></div><p class="lang-strip"><strong>Languages:</strong> ${PROFILE.languages}</p><div class="explorer-bar"><span class="explorer-pill">2,148 Followers · 500+ Connections</span><span class="explorer-pill">Rooms: ${visitedRooms.size}/4</span><span class="explorer-pill">Badges: ★ ${getCollectedCount()}/6</span></div><div class="contact-grid-2x2"><div class="cg-cell"><span>Email (click to copy)</span><button type="button" class="cg-copy-btn" data-copy-val="${PROFILE.email}">${PROFILE.email}</button></div><div class="cg-cell"><span>Mobile (click to copy)</span><button type="button" class="cg-copy-btn" data-copy-val="${PROFILE.phone}">${PROFILE.phone}</button></div><div class="cg-cell"><span>Network &amp; Code</span><a href="${PROFILE.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> · <a href="${PROFILE.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div><div class="cg-cell"><span>Quick Actions</span><a href="${PROFILE.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a> · <a href="${PROFILE.resumePdf}" download="Sumit_Kumar_Sharma_Resume.pdf">Resume PDF ↓</a></div></div></div></div>`;
    const pCtx = document.getElementById("aboutPortrait").getContext("2d"); pCtx.imageSmoothingEnabled = true; drawPixelPortrait(pCtx, 64, 72, 5.2);
    modalBody.querySelectorAll("[data-copy-val]").forEach((btn) => btn.addEventListener("click", async () => { try { await navigator.clipboard.writeText(btn.dataset.copyVal); showUiToast(`Copied ${btn.dataset.copyVal}`); } catch { showUiToast(btn.dataset.copyVal); } }));
  }
  roomModal.hidden = false;
}
function closeModal() {
  roomModal.hidden = true; currentRoom = null; currentSubItem = null;
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") { try { lastFocusedEl.focus(); } catch {} }
  lastFocusedEl = null;
}
document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", closeModal);
modalBackBtn.addEventListener("click", () => { if (currentRoom) openRoom(currentRoom); });
document.querySelectorAll("[data-open-room]").forEach((btn) => btn.addEventListener("click", () => openRoom(btn.dataset.openRoom)));
document.getElementById("exitBtn").addEventListener("click", () => { islandView.hidden = true; standardView.hidden = false; document.body.className = "mode-standard"; window.scrollTo({ top: 0, behavior: "instant" }); });
const enterIsland = () => { standardView.hidden = true; islandView.hidden = false; document.body.className = "mode-island"; resizeCanvas(); };
document.getElementById("enterIslandBtn").addEventListener("click", enterIsland);
document.getElementById("footerIslandBtn").addEventListener("click", enterIsland);
document.getElementById("stdPrintBtn").addEventListener("click", () => window.print());
document.getElementById("stdCopyEmailBtn").addEventListener("click", async () => { try { await navigator.clipboard.writeText(PROFILE.email); showUiToast(`Copied ${PROFILE.email}`); } catch { showUiToast(PROFILE.email); } });
const stdContactForm = document.getElementById("stdContactForm");
const cfStatus = document.getElementById("cfStatus");
const showCfStatus = (msg) => { if (cfStatus) { cfStatus.textContent = msg; cfStatus.hidden = false; } };
if (stdContactForm) {
  stdContactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const n = document.getElementById("cfName").value.trim(), em = document.getElementById("cfEmail").value.trim(), m = document.getElementById("cfMsg").value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${n}`);
    const body = encodeURIComponent(`Hi Sumit,\n\n${m}\n\n— ${n} (${em})`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank", "noopener");
    showCfStatus(`Opened Gmail compose to ${PROFILE.email}. You can also click "Copy Message" below.`);
    showUiToast("Opening Gmail compose...");
  });
}
const cfCopyBtn = document.getElementById("cfCopyBtn");
if (cfCopyBtn) {
  cfCopyBtn.addEventListener("click", async () => {
    const n = (document.getElementById("cfName")?.value || "").trim(), em = (document.getElementById("cfEmail")?.value || "").trim(), m = (document.getElementById("cfMsg")?.value || "").trim();
    const txt = `To: ${PROFILE.email}\nSubject: Portfolio Inquiry from ${n || "Visitor"}\n\nHi Sumit,\n\n${m || "(your message)"}\n\n— ${n || "Visitor"} (${em || "your email"})`;
    try { await navigator.clipboard.writeText(txt); showCfStatus(`Message copied! Paste it into any email app addressed to ${PROFILE.email}.`); showUiToast("Message copied to clipboard!"); }
    catch { showCfStatus(`Please email ${PROFILE.email} directly.`); showUiToast(PROFILE.email); }
  });
}
const cfWaBtn = document.getElementById("cfWhatsappBtn");
if (cfWaBtn) {
  cfWaBtn.addEventListener("click", () => {
    const n = (document.getElementById("cfName")?.value || "").trim(), m = (document.getElementById("cfMsg")?.value || "").trim();
    const txt = encodeURIComponent(n || m ? `Hi Sumit, I'm ${n || "visiting your portfolio"}. ${m}` : "Hi Sumit, I saw your portfolio at asksumit.vercel.app");
    window.open(`https://wa.me/917717771837?text=${txt}`, "_blank", "noopener");
  });
}

function renderStandardView() {
  const stdPortrait = document.getElementById("stdPortrait");
  if (stdPortrait) { const sp = stdPortrait.getContext("2d"); sp.imageSmoothingEnabled = true; drawPixelPortrait(sp, 64, 72, 5.2); }

  const impactGrid = document.getElementById("stdImpactGrid");
  if (impactGrid) {
    impactGrid.innerHTML = PROFILE.impactCards.map((c) => `<button type="button" class="ed-card ${c.tone}" data-std-impact="${c.slug}"><div class="ed-card-meta"><span>${c.category}</span><span>${c.year}</span></div><div class="ed-monogram">${c.code}</div><h3>${c.title}</h3><p>${c.summary}</p><div class="ed-card-foot"><span>${c.stack}</span><span>↗</span></div></button>`).join("");
    impactGrid.querySelectorAll("[data-std-impact]").forEach((btn) => btn.addEventListener("click", () => openRoom("impact", PROFILE.impactCards.find((x) => x.slug === btn.dataset.stdImpact))));
  }

  const timeline = document.getElementById("stdTimeline");
  if (timeline) {
    const featured = PROFILE.experienceCards.map((e, i) => ({ dates: e.dates, title: `${e.role} · ${e.company}`, desc: e.summary, expIdx: i }));
    const keyEarlier = PROFILE.earlierRoles.slice(0, 2).map((r) => ({ dates: r.dates, title: `${r.role} · ${r.company}`, desc: r.desc, expIdx: null }));
    timeline.innerHTML = [...featured, ...keyEarlier].map((item) => `<button type="button" class="std-role-row" ${item.expIdx !== null ? `data-std-exp="${item.expIdx}"` : `data-open-exp="1"`}><span class="std-role-date">${item.dates}</span><div class="std-role-main"><h3>${item.title}</h3><p>${item.desc}</p></div><span class="std-role-arrow">Details ↗</span></button>`).join("");
    timeline.querySelectorAll("[data-std-exp]").forEach((btn) => btn.addEventListener("click", () => openRoom("experience", PROFILE.experienceCards[Number(btn.dataset.stdExp)])));
    timeline.querySelectorAll("[data-open-exp]").forEach((btn) => btn.addEventListener("click", () => openRoom("experience")));
  }

  const voices = document.getElementById("stdVoicesGrid");
  if (voices) {
    voices.innerHTML = PROFILE.recommendations.map((rec) => `<blockquote class="rec-card"><p class="rec-quote">“${rec.quote}”</p><footer class="rec-author"><strong>${rec.author}</strong>${rec.role}</footer></blockquote>`).join("");
  }

  const eduList = document.getElementById("stdEduList");
  if (eduList) {
    eduList.innerHTML = PROFILE.education.map((ed) => `<div class="std-edu-item"><strong>${ed.degree}</strong><span>${ed.school} · ${ed.dates}</span></div>`).join("");
  }

  const skillsRow = document.getElementById("stdSkillsRow");
  if (skillsRow) {
    skillsRow.innerHTML = PROFILE.skills.slice(0, 12).map((s) => `<span>${s}</span>`).join("");
  }
}
renderStandardView();

/* HUD Controls */
const bikeBtn = document.getElementById("bikeBtn"), timeBtn = document.getElementById("timeBtn"), helpBtn = document.getElementById("helpBtn"), helpPopover = document.getElementById("helpPopover"), musicBtn = document.getElementById("musicBtn"), actionBtn = document.getElementById("actionBtn");
timeBtn.addEventListener("click", () => { themeIdx = (themeIdx + 1) % THEMES.length; timeBtn.textContent = THEMES[themeIdx].label; showUiToast(`Atmosphere: ${THEMES[themeIdx].key.toUpperCase()}`); });
function toggleHelp(force) { const show = force !== undefined ? force : helpPopover.hidden; helpPopover.hidden = !show; helpBtn.setAttribute("aria-expanded", String(show)); musicBtn.disabled = show; actionBtn.disabled = show; }
helpBtn.addEventListener("click", () => toggleHelp()); document.getElementById("helpCloseBtn").addEventListener("click", () => toggleHelp(false));

function startMusicTrack() {
  clearInterval(musicInterval);
  const track = melodies[trackIdx];
  ensureAudio();
  musicInterval = setInterval(() => {
    playTone(track.notes[noteIdx % track.notes.length], 0.24, 0.035, trackIdx === 0 ? "triangle" : "sine");
    noteIdx++;
  }, track.tempo);
  musicBtn.textContent = `♪ ${track.name.split(" ")[0]}`;
  musicBtn.setAttribute("aria-pressed", "true");
  syncAmbientAudio();
}
function stopMusic() {
  clearInterval(musicInterval);
  musicOn = false;
  stopAmbientAudio();
  musicBtn.textContent = "♪ Off";
  musicBtn.setAttribute("aria-pressed", "false");
}
musicBtn.addEventListener("click", () => {
  if (!musicOn) {
    musicOn = true; startMusicTrack(); showUiToast(`♪ Playing: ${melodies[trackIdx].name}`);
  } else if (trackIdx === 0) {
    trackIdx = 1; startMusicTrack(); showUiToast(`♪ Switched to: ${melodies[trackIdx].name}`);
  } else {
    trackIdx = 0; stopMusic(); showUiToast("Music paused");
  }
});

/* Canvas Engine */
const canvas = document.getElementById("worldCanvas"), ctx = canvas.getContext("2d");
const mmCanvas = document.getElementById("minimapCanvas"), mmCtx = mmCanvas.getContext("2d");
const WORLD_W = 1440, WORLD_H = 960, CENTER_X = WORLD_W / 2, CENTER_Y = WORLD_H / 2;
const buildings = [
  { id: "impact", label: "Impact", x: 360, y: 270, doorX: 360, doorY: 332, style: "citadel" },
  { id: "experience", label: "Experience", x: 1080, y: 270, doorX: 1080, doorY: 332, style: "hall" },
  { id: "credentials", label: "Credentials", x: 360, y: 675, doorX: 360, doorY: 735, style: "tower" },
  { id: "about", label: "About", x: 1080, y: 675, doorX: 1080, doorY: 735, style: "cottage" }
];
const guideNpc = { x: 610, y: 468 }, campfire = { x: 825, y: 482 }, boombox = { x: 868, y: 474 }, travelSign = { x: 720, y: 215 };
const trees = [
  { x: 165, y: 225 }, { x: 185, y: 375 }, { x: 155, y: 530 }, { x: 185, y: 715 }, { x: 230, y: 810 },
  { x: 1275, y: 225 }, { x: 1255, y: 380 }, { x: 1280, y: 540 }, { x: 1250, y: 720 }, { x: 1205, y: 810 },
  { x: 560, y: 172 }, { x: 720, y: 162 }, { x: 880, y: 172 },
  { x: 540, y: 790 }, { x: 895, y: 792 },
  { x: 530, y: 350 }, { x: 910, y: 350 }, { x: 525, y: 595 }, { x: 915, y: 595 }
];
const flowers = Array.from({ length: 56 }, (_, i) => ({ x: 180 + ((i * 113) % 1080), y: 145 + ((i * 71) % 660), c: i % 3 === 0 ? "#fff6c7" : i % 3 === 1 ? "#f7a899" : "#cde6ff" }));
const butterflies = Array.from({ length: 9 }, (_, i) => ({ x: 240 + i * 120, y: 230 + (i % 3) * 185, phase: i * 1.3, c: i % 2 === 0 ? "#ffe28a" : "#ffb5c5" }));
const fireflies = Array.from({ length: 28 }, (_, i) => ({ x: 180 + ((i * 131) % 1080), y: 140 + ((i * 89) % 680), phase: i * 0.9 }));
const sheep = [
  { x: 485, y: 475, tx: 530, ty: 495, wait: 1.4, dir: 1 },
  { x: 965, y: 485, tx: 905, ty: 510, wait: 2.0, dir: -1 },
  { x: 720, y: 270, tx: 760, ty: 290, wait: 1.7, dir: 1 }
];
const slimes = [
  { x: 470, y: 235, phase: 0 },
  { x: 970, y: 725, phase: 1.9 },
  { x: 640, y: 730, phase: 3.1 }
];
let idleTimer = 0;
const IDLE_THRESHOLD = 10;
const peacock = { x: 645, y: 525 };
const player = { x: CENTER_X, y: CENTER_Y + 42, speed: 220, targetX: null, targetY: null, walking: false, cheerTimer: 0, facing: 1, stepTimer: 0, riding: false };

function toggleBike() {
  player.riding = !player.riding;
  player.speed = player.riding ? 340 : 200;
  bikeBtn.classList.toggle("riding", player.riding);
  bikeBtn.setAttribute("aria-pressed", String(player.riding));
  bikeBtn.textContent = player.riding ? "🏍 Riding" : "🏍 Ride";
  if (musicOn) { ensureAudio(); playTone(player.riding ? 196 : 164, 0.14, 0.04, "sawtooth"); }
  showUiToast(player.riding ? "Cruising on the bike! (1.7× speed)" : "Parked the bike");
}
bikeBtn.addEventListener("click", toggleBike);

const isMobileInit = window.innerWidth <= 680;
let zoom = isMobileInit ? 1.35 : 1, targetZoom = zoom, viewScale = 1, offsetX = 0, offsetY = 0, nearbyBuilding = null;
const keys = {}, particles = [], floatingTexts = [];
const labelsWrap = document.getElementById("worldLabels"), labelEls = {};
buildings.forEach((b) => { const el = document.createElement("button"); el.type = "button"; el.className = "world-label-btn"; el.dataset.room = b.id; el.textContent = b.label; el.addEventListener("click", (e) => { e.stopPropagation(); walkToBuilding(b); }); labelsWrap.appendChild(el); labelEls[b.id] = el; });
const travelLabelEl = document.createElement("button");
travelLabelEl.type = "button"; travelLabelEl.className = "world-label-btn world-label-sign"; travelLabelEl.textContent = "30 Cities";
travelLabelEl.setAttribute("aria-label", "Open India Travel Atlas — 30 confirmed cities");
travelLabelEl.addEventListener("click", (e) => { e.stopPropagation(); player.targetX = travelSign.x; player.targetY = travelSign.y + 34; pendingRoom = "travel"; showToast("Walking to 30 Cities Atlas..."); });
labelsWrap.appendChild(travelLabelEl);

function walkToBuilding(b) { player.targetX = b.doorX; player.targetY = b.doorY; pendingRoom = b.id; showToast(`Walking to ${b.label}...`); }
function showToast(text, clickableRoom = null, autoHideMs = 0) { worldToast.textContent = text; worldToast.hidden = false; worldToast.onclick = clickableRoom ? () => openRoom(clickableRoom) : null; clearTimeout(toastClearTimer); if (autoHideMs > 0) toastClearTimer = setTimeout(hideToast, autoHideMs); }
function hideToast() { worldToast.hidden = true; worldToast.onclick = null; clearTimeout(toastClearTimer); }
function burst(x, y, colors, count = 16, speed = 85) { for (let i = 0; i < count; i++) { const a = (Math.PI * 2 * i) / count + Math.random() * 0.3; particles.push({ x, y, vx: Math.cos(a) * (speed * 0.45 + Math.random() * speed), vy: Math.sin(a) * (speed * 0.45 + Math.random() * speed) - 26, life: 0.8 + Math.random() * 0.3, color: colors[i % colors.length], size: 5 + (i % 2) * 2 }); } }
function triggerCheer() { if (player.cheerTimer > 0) return; player.cheerTimer = 1.05; actionBtn.disabled = true; actionBtn.textContent = "Cheering"; if (musicOn) { ensureAudio(); playTone(587.3, 0.16, 0.045); } burst(player.x, player.y - 12, ["#ffe58a", "#e27d67", "#7ce2b6", "#fff8d8"], 18, 80); setTimeout(() => { if (helpPopover.hidden) actionBtn.disabled = false; actionBtn.textContent = "Cheer"; }, 1050); }
actionBtn.addEventListener("click", triggerCheer);
const zoomResetBtn = document.getElementById("zoomResetBtn");
function updateZoomLabel() { zoomResetBtn.textContent = `${targetZoom.toFixed(1).replace(/\.0$/, "")}x`; }
updateZoomLabel();
document.getElementById("zoomOutBtn").addEventListener("click", () => { targetZoom = Math.max(0.68, Math.round((targetZoom - 0.18) * 100) / 100); updateZoomLabel(); });
zoomResetBtn.addEventListener("click", () => { targetZoom = 1; updateZoomLabel(); });
document.getElementById("zoomInBtn").addEventListener("click", () => { targetZoom = Math.min(1.5, Math.round((targetZoom + 0.18) * 100) / 100); updateZoomLabel(); });

function resizeCanvas() { const dpr = Math.min(window.devicePixelRatio || 1, 2); canvas.width = Math.floor(window.innerWidth * dpr); canvas.height = Math.floor(window.innerHeight * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"; }
window.addEventListener("resize", resizeCanvas); resizeCanvas();
const screenToWorld = (sx, sy) => ({ x: (sx - offsetX) / viewScale, y: (sy - offsetY) / viewScale });
const worldToScreen = (wx, wy) => ({ x: wx * viewScale + offsetX, y: wy * viewScale + offsetY });
function clampToIsland(x, y) {
  return {
    x: Math.max(125, Math.min(WORLD_W - 125, x)),
    y: Math.max(125, Math.min(WORLD_H - 125, y))
  };
}

canvas.addEventListener("wheel", (e) => {
  if (!roomModal.hidden || !helpPopover.hidden || islandView.hidden) return;
  e.preventDefault();
  const delta = e.deltaY > 0 ? -0.1 : 0.1;
  targetZoom = Math.min(1.5, Math.max(0.68, Math.round((targetZoom + delta) * 100) / 100));
  updateZoomLabel();
}, { passive: false });
canvas.addEventListener("pointerdown", (e) => {
  if (!roomModal.hidden || !helpPopover.hidden) return;
  const p = screenToWorld(e.clientX, e.clientY);
  if (Math.hypot(p.x - travelSign.x, p.y - travelSign.y) < 38) { player.targetX = travelSign.x; player.targetY = travelSign.y + 34; pendingRoom = "travel"; showToast("Walking to 30 Cities Atlas..."); return; }
  if (Math.hypot(p.x - campfire.x, p.y - campfire.y) < 28) { campfireLit = !campfireLit; showUiToast(campfireLit ? "Campfire lit! 🔥" : "Campfire extinguished"); return; }
  if (Math.hypot(p.x - boombox.x, p.y - boombox.y) < 26) { musicBtn.click(); return; }
  if (Math.hypot(p.x - guideNpc.x, p.y - guideNpc.y) < 28) { const tip = GUIDE_TIPS[guideTipIdx % GUIDE_TIPS.length]; guideTipIdx++; showToast(`Guide: ${tip}`, null, 4500); return; }
  for (const b of buildings) { if (Math.abs(p.x - b.x) < 92 && p.y > b.y - 115 && p.y < b.y + 52) { walkToBuilding(b); return; } }
  const c = clampToIsland(p.x, p.y); player.targetX = c.x; player.targetY = c.y; pendingRoom = null; hideToast();
});
mmCanvas.addEventListener("pointerdown", (e) => { const r = mmCanvas.getBoundingClientRect(); const c = clampToIsland(((e.clientX - r.left) / r.width) * WORLD_W, ((e.clientY - r.top) / r.height) * WORLD_H); player.targetX = c.x; player.targetY = c.y; pendingRoom = null; hideToast(); });
const touchDirs = { up: false, down: false, left: false, right: false };
document.querySelectorAll(".touch-dpad button").forEach((btn) => { const dir = btn.dataset.dir; btn.addEventListener("pointerdown", (e) => { e.preventDefault(); touchDirs[dir] = true; }); ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => btn.addEventListener(ev, () => { touchDirs[dir] = false; })); });
window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdPalette && !cmdPalette.hidden) closeCmdPalette(); else openCmdPalette();
    return;
  }
  if (cmdPalette && !cmdPalette.hidden) {
    if (e.key === "Escape") { closeCmdPalette(); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); cmdSelIdx = Math.min(cmdFiltered.length - 1, cmdSelIdx + 1); renderCmdList(); return; }
    if (e.key === "ArrowUp") { e.preventDefault(); cmdSelIdx = Math.max(0, cmdSelIdx - 1); renderCmdList(); return; }
    if (e.key === "Enter" && cmdFiltered[cmdSelIdx]) { e.preventDefault(); const act = cmdFiltered[cmdSelIdx]; closeCmdPalette(); act.run(); return; }
    return;
  }
  if (e.key === "Escape") { if (!roomModal.hidden) { if (currentSubItem && currentRoom) openRoom(currentRoom); else closeModal(); } else if (!helpPopover.hidden) toggleHelp(false); return; }
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) return;
  if (!roomModal.hidden || islandView.hidden) return;
  keys[e.key.toLowerCase()] = true;
  if (e.key.toLowerCase() === "b") toggleBike();
  if (e.key.toLowerCase() === "h") honkHorn();
  if (e.key.toLowerCase() === "g") toggleGame();
  if (e.key === " ") { e.preventDefault(); triggerCheer(); }
  if (e.key === "Enter" && nearbyBuilding && !game.active) openRoom(nearbyBuilding.id);
});
window.addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });

/* Preload high-craft 32-bit/64-bit sprites */

const loadingPill = document.getElementById("loadingPill");
const hideLoading = () => { if (loadingPill) loadingPill.classList.add("done"); };
let loadedCoreSprites = 0;
const CORE_SPRITES = new Set(["player_portrait", "castle", "player_walk"]);
Object.entries(SPRITE_DEFS).forEach(([key, def]) => {
  const img = new Image();
  img.onload = () => {
    if (key === "player_portrait") redrawAllPortraits();
    if (CORE_SPRITES.has(key)) { loadedCoreSprites++; if (loadedCoreSprites >= CORE_SPRITES.size) hideLoading(); }
  };
  img.onerror = () => { if (CORE_SPRITES.has(key)) { loadedCoreSprites++; if (loadedCoreSprites >= CORE_SPRITES.size) hideLoading(); } };
  img.src = def.src;
  SPRITES[key] = img;
});
setTimeout(hideLoading, 1800);

/* Offscreen textured grass tile pattern (mossy-lime Tiny Swords feel) */
const grassTile = document.createElement("canvas");
grassTile.width = 64; grassTile.height = 64;
const gCtx = grassTile.getContext("2d");
gCtx.fillStyle = "#87b952"; gCtx.fillRect(0, 0, 64, 64);
const grassSpecks = [
  [4,6,"#7aa848"],[12,18,"#96c95d"],[24,10,"#79a847"],[38,4,"#9bc962"],[52,14,"#7aa848"],
  [8,34,"#96c95d"],[18,46,"#75a343"],[30,28,"#96c95d"],[46,38,"#7aa848"],[58,28,"#9bc962"],
  [14,56,"#96c95d"],[28,58,"#7aa848"],[42,54,"#96c95d"],[56,58,"#75a343"],[2,50,"#79a847"],
  [36,18,"#82b34d"],[20,24,"#9bc962"],[50,48,"#9bc962"],[6,22,"#75a343"]
];
grassSpecks.forEach(([x,y,c]) => { gCtx.fillStyle = c; gCtx.fillRect(x, y, 4, 2); gCtx.fillRect(x+2, y+2, 2, 2); });
const grassPattern = ctx.createPattern(grassTile, "repeat");

const bushes = [
  { x: 250, y: 370 }, { x: 580, y: 245 }, { x: 860, y: 245 }, { x: 1190, y: 370 },
  { x: 245, y: 550 }, { x: 1195, y: 550 }, { x: 525, y: 745 }, { x: 915, y: 745 },
  { x: 720, y: 345 }, { x: 480, y: 560 }, { x: 960, y: 560 }
];
const rocks = [
  { x: 470, y: 405 }, { x: 970, y: 405 }, { x: 455, y: 575 }, { x: 985, y: 575 },
  { x: 775, y: 290 }, { x: 660, y: 655 }, { x: 130, y: 310 }, { x: 1315, y: 610 },
  { x: 610, y: 200 }, { x: 830, y: 200 }
];

let camX = CENTER_X, camY = CENTER_Y;
function drawIsland(time) {
  const vw = window.innerWidth, vh = window.innerHeight, t = THEMES[themeIdx];
  ctx.fillStyle = t.dark ? "#163440" : "#347282"; ctx.fillRect(0, 0, vw, vh);
  ctx.fillStyle = t.dark ? "rgba(180,220,255,0.16)" : "rgba(235,250,252,0.2)";
  for (let i = 0; i < 28; i++) ctx.fillRect(Math.round(((i * 167 + time * 14) % (vw + 80)) - 40), Math.round((i * 89) % vh), 26, 3);

  // Smooth camera follow framed cleanly below top HUD and showing southern pier
  camX += (player.x - camX) * 0.08;
  camY += (player.y - camY) * 0.08;
  const isPortrait = vw <= 680 && vh > vw;
  viewScale = Math.min(vw / (isPortrait ? 1180 : 1380), (vh - (isPortrait ? 180 : 76)) / 920) * zoom;
  offsetX = vw / 2 - (CENTER_X + (camX - CENTER_X) * Math.min(1, 0.35 * zoom)) * viewScale;
  offsetY = (isPortrait ? 102 : 54) + (vh - (isPortrait ? 180 : 64)) / 2 - (CENTER_Y + (camY - CENTER_Y) * Math.min(1, 0.35 * zoom)) * viewScale;
  ctx.save(); ctx.translate(offsetX, offsetY); ctx.scale(viewScale, viewScale);

  // Snow-capped Himalayan mountains peeking behind the northern horizon
  const mtnColor = t.dark ? "#203344" : "#4f7285", mtnHi = t.dark ? "#2c465c" : "#678fa3", snowColor = t.dark ? "#b6cde0" : "#f6fafc";
  if (islandWeather === "rain") {
    // Subtle soft atmospheric cloud mist over the peaks (rainbow renders in foreground sky layer!)
    ctx.fillStyle = "rgba(180, 215, 228, 0.14)";
    ctx.fillRect(-300, -100, WORLD_W + 600, 280);
  }
  const drawPeak = (px, py, pw, ph) => {
    ctx.fillStyle = mtnColor; ctx.beginPath(); ctx.moveTo(px - pw, py); ctx.lineTo(px, py - ph); ctx.lineTo(px + pw, py); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mtnHi; ctx.beginPath(); ctx.moveTo(px, py - ph); ctx.lineTo(px + pw, py); ctx.lineTo(px, py); ctx.closePath(); ctx.fill();
    ctx.fillStyle = snowColor; ctx.beginPath(); ctx.moveTo(px - pw * 0.34, py - ph * 0.66); ctx.lineTo(px, py - ph); ctx.lineTo(px + pw * 0.34, py - ph * 0.66); ctx.lineTo(px + pw * 0.12, py - ph * 0.56); ctx.lineTo(px, py - ph * 0.68); ctx.lineTo(px - pw * 0.15, py - ph * 0.55); ctx.closePath(); ctx.fill();
  };
  drawPeak(290, 140, 150, 128); drawPeak(510, 126, 195, 156); drawPeak(745, 124, 210, 168); drawPeak(965, 128, 185, 148); drawPeak(1165, 142, 150, 122);

  // Pier + bobbing wooden boat on southern harbor
  const bobBoat = Math.sin(time * 2.5) * 3;
  ctx.fillStyle = "#8a623c"; ctx.fillRect(CENTER_X + 36, CENTER_Y + 368, 46, 70);
  ctx.strokeStyle = "#2b2114"; ctx.lineWidth = 2; ctx.strokeRect(CENTER_X + 36, CENTER_Y + 368, 46, 70);
  ctx.fillStyle = "#6e4b2c"; for (let py = 0; py < 6; py++) ctx.fillRect(CENTER_X + 38, CENTER_Y + 375 + py * 11, 42, 2);
  ctx.fillStyle = "#a35d3b"; ctx.beginPath(); ctx.ellipse(CENTER_X + 114, CENTER_Y + 412 + bobBoat, 32, 13, 0.12, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#2b2114"; ctx.stroke();
  ctx.fillStyle = "#d9c3a0"; ctx.fillRect(CENTER_X + 100, CENTER_Y + 409 + bobBoat, 28, 5);

  // Crisp expanded stepped pixel-art island silhouette with white sea-foam border
  const foamPulse = Math.sin(time * 2.4) * 2.5;
  const drawIslandShape = (pad, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(108 - pad, 114 - pad, 1224 + pad * 2, 732 + pad * 2, 52);
    ctx.fill();
    ctx.fillRect(190 - pad, 88 - pad, 1060 + pad * 2, 46 + pad);
    ctx.fillRect(184 - pad, 822, 1072 + pad * 2, 38 + pad);
    ctx.fillRect(80 - pad, 200 - pad, 48 + pad, 560 + pad * 2);
    ctx.fillRect(1312, 210 - pad, 48 + pad, 540 + pad * 2);
  };
  drawIslandShape(14 + foamPulse, t.dark ? "rgba(180,225,235,0.45)" : "rgba(244,252,250,0.88)");
  drawIslandShape(6, "#1f3430");
  drawIslandShape(2, t.dark ? "#355d47" : (grassPattern || "#87b952"));

  // Subtle dark grass overhang bottom edge
  ctx.fillStyle = t.dark ? "#1f3e31" : "#5e8f3c";
  ctx.fillRect(184, 850, 1072, 10);

  // Scenic Perimeter Bike Trail + crisp H-shaped main path connecting all 4 buildings
  ctx.strokeStyle = t.dark ? "#6b614b" : "#b8ab72";
  ctx.lineWidth = 32;
  ctx.beginPath();
  ctx.roundRect(215, 200, 1010, 560, 64);
  ctx.stroke();
  ctx.strokeStyle = t.dark ? "#7d7258" : "#c7ba80";
  ctx.lineWidth = 24;
  ctx.stroke();

  ctx.fillStyle = t.dark ? "#7d7258" : "#c7ba80";
  ctx.fillRect(342, CENTER_Y - 22, 756, 44);
  ctx.fillRect(340, 270, 44, 425);
  ctx.fillRect(1056, 270, 44, 425);

  // Center plaza stone circle + fountain
  ctx.fillStyle = t.dark ? "#605948" : "#c7ba80"; ctx.beginPath(); ctx.ellipse(CENTER_X, CENTER_Y, 82, 54, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#7a888f"; ctx.strokeStyle = "#1f2e2b"; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(CENTER_X, CENTER_Y - 12, 26, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#4cc3d9"; ctx.beginPath(); ctx.ellipse(CENTER_X, CENTER_Y - 14, 20, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f2fcff"; ctx.fillRect(CENTER_X - 2, CENTER_Y - 30 + Math.sin(time * 9) * 2, 4, 16);

  // Colorful Himalayan prayer flags strung between upper pines
  const flagColors = ["#3b75c4", "#f7f4eb", "#d9534f", "#3e8e5a", "#f0c24b"];
  ctx.strokeStyle = "#2b2114"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(560, 114); ctx.quadraticCurveTo(720, 146, 880, 114); ctx.stroke();
  for (let i = 0; i < 13; i++) {
    const u = (i + 0.5) / 13;
    const fx = 560 + (880 - 560) * u;
    const fy = (1 - u) * (1 - u) * 114 + 2 * (1 - u) * u * 146 + u * u * 114;
    ctx.fillStyle = flagColors[i % flagColors.length];
    ctx.fillRect(fx - 5, fy, 10, 12 + Math.sin(time * 5 + i) * 1.4);
  }

  flowers.forEach((f) => { ctx.fillStyle = f.c; ctx.fillRect(f.x, f.y, 4, 4); });

  // Soft cream proximity circle around player when near a building door (matching reference!)
  if (nearbyBuilding) {
    ctx.fillStyle = "rgba(255, 248, 216, 0.24)";
    ctx.strokeStyle = "rgba(255, 248, 216, 0.85)";
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(nearbyBuilding.doorX, nearbyBuilding.doorY - 8, 56, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e27d67";
    ctx.beginPath(); ctx.arc(nearbyBuilding.doorX, nearbyBuilding.doorY - 22, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#fff8d8"; ctx.lineWidth = 2; ctx.stroke();
  }

  if (player.targetX !== null && player.targetY !== null) {
    const pulse = 1 + Math.sin(time * 7) * 0.2;
    ctx.strokeStyle = "rgba(255, 248, 216, 0.9)"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(player.targetX, player.targetY, 16 * pulse, 10 * pulse, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#e27d67"; ctx.beginPath(); ctx.arc(player.targetX, player.targetY, 4, 0, Math.PI * 2); ctx.fill();
  }

  const renderList = [
    ...rocks.map((rk) => ({ y: rk.y, draw: () => drawRock(rk.x, rk.y) })),
    ...bushes.map((bs) => ({ y: bs.y, draw: () => drawBush(bs.x, bs.y, time, t.dark) })),
    ...trees.map((tr) => ({ y: tr.y, draw: () => drawTree(tr.x, tr.y, time, t.dark) })),
    ...buildings.map((b) => ({ y: b.y + 34, draw: () => drawBuilding(b, time, t.dark) })),
    ...orbs.filter((o) => !o.collected).map((o) => ({ y: o.y, draw: () => drawOrb(o, time) })),
    { y: travelSign.y, draw: () => drawTravelSign(time) },
    { y: guideNpc.y, draw: () => drawGuideNpc(time) },
    { y: campfire.y, draw: () => drawCampfire(time) },
    { y: boombox.y, draw: () => drawBoombox(time) },
    ...sheep.map((s) => ({ y: s.y, draw: () => drawSheep(s, time) })),
    ...(islandWeather === "rain" ? [{ y: peacock.y, draw: () => drawPeacock(peacock.x, peacock.y, time) }] : []),
    ...game.items.map((it) => ({ y: it.y, draw: () => drawGameItem(it, time) })),
    ...slimes.map((sl) => ({ y: sl.y, draw: () => drawSlime(sl, time) })),
    ...(islandWeather === "snow" && idleTimer >= IDLE_THRESHOLD ? [{ y: player.y + 11, draw: () => drawSnowman(player.x + player.facing * 36, player.y + 8, idleTimer - IDLE_THRESHOLD, time) }] : []),
    { y: player.y + 10, draw: () => drawPlayer(time, t.dark) }
  ];
  renderList.sort((a, b) => a.y - b.y); renderList.forEach((item) => item.draw());

  if (t.dark) { fireflies.forEach((ff) => { const a = 0.35 + Math.sin(time * 3 + ff.phase) * 0.45; ctx.fillStyle = `rgba(255, 232, 128, ${Math.max(0, a)})`; ctx.fillRect(ff.x + Math.sin(time * 1.1 + ff.phase) * 14, ff.y + Math.cos(time * 1.4 + ff.phase) * 10, 4, 4); }); }
  else { butterflies.forEach((bf) => { const bx = bf.x + Math.sin(time * 1.3 + bf.phase) * 24, by = bf.y + Math.cos(time * 2.1 + bf.phase) * 10, wing = Math.sin(time * 14 + bf.phase) > 0 ? 4 : 2; ctx.fillStyle = bf.c; ctx.fillRect(bx - wing, by, wing, 3); ctx.fillRect(bx + 1, by, wing, 3); }); }
  particles.forEach((p) => { ctx.fillStyle = p.color; ctx.globalAlpha = Math.max(0, p.life); ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size); ctx.globalAlpha = 1; });
  floatingTexts.forEach((ft) => { ctx.save(); ctx.globalAlpha = Math.max(0, ft.life); ctx.font = "bold 13px monospace"; ctx.textAlign = "center"; ctx.fillStyle = "#1a140d"; ctx.fillText(ft.text, ft.x + 1, ft.y + 1); ctx.fillStyle = "#ffe58a"; ctx.fillText(ft.text, ft.x, ft.y); ctx.restore(); });
  if (t.tint) { ctx.fillStyle = t.tint; ctx.fillRect(-400, -300, WORLD_W + 800, WORLD_H + 600); }
  if (islandWeather === "snow") {
    // 1. Soft icy atmospheric veil + shimmering snow sparkle dust on the meadow
    ctx.fillStyle = "rgba(218, 236, 255, 0.2)"; ctx.fillRect(-400, -300, WORLD_W + 800, WORLD_H + 600);
    // Accumulated soft winter snowdrifts across northern edge & corners
    ctx.fillStyle = "rgba(244, 250, 255, 0.34)";
    ctx.beginPath(); ctx.ellipse(290, 148, 180, 42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(720, 136, 240, 48, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(1150, 148, 180, 42, 0, 0, Math.PI * 2); ctx.fill();
    // Gentle twinkling frost glints
    for (let i = 0; i < 24; i++) {
      const gx = 160 + ((i * 179) % 1120), gy = 165 + ((i * 97) % 640);
      const ga = Math.max(0, Math.sin(time * 2.8 + i * 1.7)) * 0.72;
      if (ga > 0.1) { ctx.fillStyle = `rgba(255,255,255,${ga})`; ctx.fillRect(gx - 1, gy - 4, 2, 8); ctx.fillRect(gx - 4, gy - 1, 8, 2); }
    }
    // 2. Three-depth parallax crystalline snowfall
    weatherDrops.forEach((d, idx) => {
      const layer = idx % 3; // 0 = far bokeh, 1 = mid flake, 2 = foreground crystal star
      const speed = layer === 0 ? 28 : layer === 1 ? 48 : 66;
      const sway = Math.sin(time * (0.65 + layer * 0.25) + d.p) * (24 + layer * 16);
      const fx = (d.x + sway + time * (10 + layer * 8) + 14400) % 1440;
      const fy = (d.y + time * speed * d.s) % 960;
      if (layer === 0) {
        const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, 6 * d.s);
        g.addColorStop(0, "rgba(255,255,255,0.52)"); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy, 6 * d.s, 0, Math.PI * 2); ctx.fill();
      } else if (layer === 1) {
        ctx.fillStyle = "rgba(246, 251, 255, 0.82)";
        ctx.beginPath(); ctx.arc(fx, fy, 3.1 * d.s, 0, Math.PI * 2); ctx.fill();
      } else {
        drawSnowflakeCrystal(fx, fy, 6.8 * d.s, time * 0.7 + d.p, 0.92);
      }
    });
    // 3. Soft frosty edge vignette in screen space
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const dpr = Math.min(window.devicePixelRatio || 1, 2), sw = canvas.width, sh = canvas.height;
    const vg = ctx.createRadialGradient(sw / 2, sh / 2, sw * 0.28, sw / 2, sh / 2, sw * 0.62);
    vg.addColorStop(0, "rgba(210,235,255,0)"); vg.addColorStop(1, "rgba(210,235,255,0.28)");
    ctx.fillStyle = vg; ctx.fillRect(0, 0, sw, sh);
    ctx.restore();
  } else if (islandWeather === "rain") {
    // 1. Moody cool rain tint
    ctx.fillStyle = "rgba(32, 62, 76, 0.20)"; ctx.fillRect(-400, -300, WORLD_W + 800, WORLD_H + 600);
    // 2. Luminous double rainbow clearly visible BELOW top HUD across peaks & meadow!
    drawLuminousRainbow(CENTER_X, 540, 445, time, 0.95);
    // 3. Animated splash ripples on grass & paths
    for (let i = 0; i < 16; i++) {
      const rp = (time * 1.45 + i * 0.37) % 1;
      const rx = 180 + ((i * 211) % 1080), ry = 210 + ((i * 127) % 560);
      ctx.strokeStyle = `rgba(215, 245, 255, ${(1 - rp) * 0.55})`; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(rx, ry, 4 + rp * 16, 2 + rp * 5.5, 0, 0, Math.PI * 2); ctx.stroke();
    }
    // 4. Glossy slanted rain streaks (two depth layers)
    ctx.strokeStyle = "rgba(195, 236, 250, 0.42)"; ctx.lineWidth = 1.1; ctx.beginPath();
    weatherDrops.slice(0, 40).forEach((d) => { const fx = (d.x - time * 125 * d.s + 14400) % 1440, fy = (d.y + time * 420 * d.s) % 960; ctx.moveTo(fx, fy); ctx.lineTo(fx - 6, fy + 18); });
    ctx.stroke();
    ctx.strokeStyle = "rgba(220, 248, 255, 0.72)"; ctx.lineWidth = 1.8; ctx.beginPath();
    weatherDrops.slice(40).forEach((d) => { const fx = (d.x - time * 175 * d.s + 14400) % 1440, fy = (d.y + time * 560 * d.s) % 960; ctx.moveTo(fx, fy); ctx.lineTo(fx - 9, fy + 28); });
    ctx.stroke();
  } else if (islandWeather === "coffee") {
    // Warm golden morning glow + diagonal sunbeams + soft rising aroma motes
    ctx.fillStyle = "rgba(255, 208, 148, 0.14)"; ctx.fillRect(-400, -300, WORLD_W + 800, WORLD_H + 600);
    ctx.save(); ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < 3; i++) {
      const bx = 240 + i * 320;
      const bg = ctx.createLinearGradient(bx, 0, bx + 260, 760);
      bg.addColorStop(0, "rgba(255,232,175,0.22)"); bg.addColorStop(1, "rgba(255,232,175,0)");
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.moveTo(bx, 40); ctx.lineTo(bx + 150, 40); ctx.lineTo(bx + 390, 880); ctx.lineTo(bx + 180, 880); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    weatherDrops.slice(0, 28).forEach((d) => {
      const fx = (d.x + Math.sin(time * 0.7 + d.p) * 28 + 1440) % 1440;
      const fy = (960 - ((d.y + time * 18 * d.s) % 960));
      const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, 12 * d.s);
      g.addColorStop(0, "rgba(255,236,192,0.42)"); g.addColorStop(1, "rgba(255,236,192,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy, 12 * d.s, 0, Math.PI * 2); ctx.fill();
    });
  } else if (islandWeather === "festival") {
    // Glowing floating paper lanterns with warm radial halos
    weatherDrops.slice(0, 32).forEach((d) => {
      const fx = (d.x + Math.sin(time * 0.8 + d.p) * 28 + 1440) % 1440;
      const fy = (960 - ((d.y + time * 26 * d.s) % 960));
      const flicker = 0.88 + Math.sin(time * 7 + d.p) * 0.12;
      const g = ctx.createRadialGradient(fx, fy, 2, fx, fy, 24 * d.s);
      g.addColorStop(0, `rgba(255, 224, 130, ${0.46 * flicker})`); g.addColorStop(0.45, `rgba(255, 148, 66, ${0.22 * flicker})`); g.addColorStop(1, "rgba(255, 148, 66, 0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy, 24 * d.s, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ff9f43"; ctx.beginPath(); ctx.roundRect(fx - 4.5, fy - 6, 9, 12, 3); ctx.fill();
      ctx.fillStyle = "#fff4bd"; ctx.fillRect(fx - 2.5, fy - 3, 5, 6);
    });
  }
  ctx.restore();
}

function drawRock(x, y) {
  ctx.fillStyle = "rgba(23,32,24,0.22)"; ctx.beginPath(); ctx.ellipse(x, y + 6, 15, 6, 0, 0, Math.PI * 2); ctx.fill();
  const img = SPRITES.rock;
  if (img && img.complete && img.naturalWidth > 0) {
    const d = SPRITE_DEFS.rock;
    ctx.drawImage(img, Math.round(x - d.w / 2), Math.round(y - d.anchorY), d.w, d.h);
  } else {
    ctx.fillStyle = "#5f7a85"; ctx.strokeStyle = "#1f2e2b"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y, 12, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
}
function drawBush(x, y, time, isDark) {
  const sway = Math.sin(time * 2 + x * 0.1) * 0.8;
  ctx.fillStyle = "rgba(23,32,24,0.22)"; ctx.beginPath(); ctx.ellipse(x, y + 8, 22, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1f2e22";
  ctx.beginPath(); ctx.arc(x - 10 + sway, y, 11, 0, Math.PI * 2); ctx.arc(x + 10 + sway, y, 11, 0, Math.PI * 2); ctx.arc(x + sway, y - 6, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = isDark ? "#265239" : "#4d8a42";
  ctx.beginPath(); ctx.arc(x - 10 + sway, y, 9, 0, Math.PI * 2); ctx.arc(x + 10 + sway, y, 9, 0, Math.PI * 2); ctx.arc(x + sway, y - 6, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = isDark ? "#33694a" : "#7dbb52";
  ctx.beginPath(); ctx.arc(x - 3 + sway, y - 9, 7, 0, Math.PI * 2); ctx.arc(x + 7 + sway, y - 3, 5, 0, Math.PI * 2); ctx.fill();
}
function drawTree(x, y, time, isDark) {
  const sway = Math.sin(time * 1.6 + x * 0.05) * 1.2;
  ctx.fillStyle = "rgba(23,32,24,0.26)"; ctx.beginPath(); ctx.ellipse(x, y + 8, 24, 9, 0, 0, Math.PI * 2); ctx.fill();
  const img = SPRITES.pine;
  if (img && img.complete && img.naturalWidth > 0) {
    const d = SPRITE_DEFS.pine;
    ctx.drawImage(img, Math.round(x - d.w / 2 + sway * 0.5), Math.round(y - d.anchorY), d.w, d.h);
  } else {
    ctx.fillStyle = "#5c3e28"; ctx.fillRect(x - 4, y - 10, 8, 16);
    ctx.fillStyle = isDark ? "#1f4733" : "#2d6044"; ctx.beginPath(); ctx.moveTo(x - 21 + sway, y - 6); ctx.lineTo(x + sway, y - 48); ctx.lineTo(x + 21 + sway, y - 6); ctx.closePath(); ctx.fill();
  }
}
function drawBuilding(b, time, isDark) {
  const { x, y, style } = b;
  const spriteMap = { citadel: "castle", hall: "hall", tower: "guild", cottage: "cottage" };
  const sKey = spriteMap[style] || "cottage";
  const img = SPRITES[sKey];
  const d = SPRITE_DEFS[sKey];
  ctx.fillStyle = "rgba(20, 32, 24, 0.3)";
  ctx.beginPath(); ctx.ellipse(x, y + 36, d.w * 0.44, 18, 0, 0, Math.PI * 2); ctx.fill();
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, Math.round(x - d.w / 2), Math.round(y + 38 - d.h), d.w, d.h);
  }
  if (isDark) {
    ctx.fillStyle = "rgba(255, 224, 130, 0.16)";
    ctx.beginPath(); ctx.ellipse(x, y + 32, 56, 22, 0, 0, Math.PI * 2); ctx.fill();
  }
}
function drawOrb(o, time) {
  const bob = Math.sin(time * 3.8 + o.x * 0.05) * 4;
  ctx.fillStyle = "rgba(244, 200, 105, 0.28)"; ctx.beginPath(); ctx.arc(o.x, o.y + bob, 14 + Math.sin(time * 5) * 2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffe58a"; ctx.beginPath(); ctx.arc(o.x, o.y + bob, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.fillRect(o.x - 3, o.y + bob - 4, 3, 3);
}
function drawTravelSign(time) {
  const pulse = Math.sin(time * 3.2) * 0.5;
  ctx.fillStyle = "rgba(23,32,24,0.25)"; ctx.beginPath(); ctx.ellipse(travelSign.x, travelSign.y + 10, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#5c3e28"; ctx.strokeStyle = "#1f1814"; ctx.lineWidth = 2;
  ctx.fillRect(travelSign.x - 3, travelSign.y - 26, 6, 36); ctx.strokeRect(travelSign.x - 3, travelSign.y - 26, 6, 36);
  ctx.fillStyle = "#f4dca8";
  ctx.fillRect(travelSign.x - 28, travelSign.y - 30 + pulse, 56, 18); ctx.strokeRect(travelSign.x - 28, travelSign.y - 30 + pulse, 56, 18);
  ctx.fillStyle = "#2b2114"; ctx.font = "bold 9px monospace"; ctx.textAlign = "center";
  ctx.fillText("30 CITIES", travelSign.x, travelSign.y - 18 + pulse);
}
function drawGuideNpc(time) {
  const bob = Math.sin(time * 2.5) * 1.1;
  const x = Math.round(guideNpc.x), y = Math.round(guideNpc.y);
  ctx.save();
  ctx.translate(x, y);
  // Soft grounded shadow
  ctx.fillStyle = "rgba(18,28,22,0.32)";
  ctx.beginPath(); ctx.ellipse(0, 11, 18, 6.5, 0, 0, Math.PI * 2); ctx.fill();
  const img = SPRITES.guide_npc;
  if (img && img.complete && img.naturalWidth > 0) {
    const d = SPRITE_DEFS.guide_npc;
    ctx.drawImage(img, Math.round(-d.w / 2), Math.round(12 - d.h + bob), d.w, d.h);
  } else {
    ctx.fillStyle = "#2d5949"; ctx.fillRect(-8, -14 + bob, 16, 22);
    ctx.fillStyle = "#d9a077"; ctx.fillRect(-6, -24 + bob, 12, 10);
  }
  // Floating crisp speech bubble "?" above hat
  const qBob = Math.sin(time * 3.8) * 2.0;
  ctx.fillStyle = "#181d22"; ctx.beginPath(); ctx.roundRect(-10, -96 + qBob, 20, 18, 5); ctx.fill();
  ctx.fillStyle = "#fff8d8"; ctx.beginPath(); ctx.roundRect(-8.5, -94.5 + qBob, 17, 15, 4); ctx.fill();
  ctx.fillStyle = "#fff8d8"; ctx.beginPath(); ctx.moveTo(-3, -80 + qBob); ctx.lineTo(3, -80 + qBob); ctx.lineTo(0, -75 + qBob); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#c85e4d"; ctx.font = "bold 12px monospace"; ctx.textAlign = "center";
  ctx.fillText("?", 0, -83 + qBob);
  ctx.restore();
}
function drawCampfire(time) {
  ctx.fillStyle = "#5c4028"; ctx.fillRect(campfire.x - 10, campfire.y + 2, 20, 5); ctx.fillRect(campfire.x - 7, campfire.y - 1, 14, 4);
  if (campfireLit) {
    ctx.fillStyle = "rgba(255, 165, 65, 0.22)"; ctx.beginPath(); ctx.arc(campfire.x, campfire.y - 4, 26 + Math.sin(time * 9) * 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ff7d3b"; ctx.beginPath(); ctx.moveTo(campfire.x - 8, campfire.y + 1); ctx.lineTo(campfire.x, campfire.y - 14 - Math.sin(time * 12) * 3); ctx.lineTo(campfire.x + 8, campfire.y + 1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffe58a"; ctx.beginPath(); ctx.moveTo(campfire.x - 4, campfire.y + 1); ctx.lineTo(campfire.x, campfire.y - 9); ctx.lineTo(campfire.x + 4, campfire.y + 1); ctx.closePath(); ctx.fill();
  }
}
function drawBoombox(time) {
  const pulse = musicOn ? Math.sin(time * 12) * 1.2 : 0;
  ctx.fillStyle = "rgba(23,32,24,0.22)"; ctx.beginPath(); ctx.ellipse(boombox.x, boombox.y + 6, 13, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2b3038"; ctx.fillRect(boombox.x - 11, boombox.y - 10 - pulse * 0.4, 22, 14 + pulse * 0.4);
  ctx.fillStyle = "#6c7685"; ctx.fillRect(boombox.x - 7, boombox.y - 14, 14, 4);
  ctx.fillStyle = musicOn ? "#ffe58a" : "#4f5966";
  ctx.beginPath(); ctx.arc(boombox.x - 6, boombox.y - 3, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(boombox.x + 6, boombox.y - 3, 4, 0, Math.PI * 2); ctx.fill();
  if (musicOn) {
    const ny = (time * 22) % 24;
    ctx.fillStyle = "#fff8d8"; ctx.font = "bold 12px monospace"; ctx.textAlign = "center";
    ctx.fillText("♪", boombox.x + Math.sin(time * 4) * 5, boombox.y - 16 - ny);
  }
}
/* Himalayan Chai Run Mini-Game */
const gameBtn = document.getElementById("gameBtn"), gameHud = document.getElementById("gameHud");
const ghScore = document.getElementById("ghScore"), ghComboWrap = document.getElementById("ghComboWrap"), ghCombo = document.getElementById("ghCombo"), ghTime = document.getElementById("ghTime"), ghBest = document.getElementById("ghBest");
const BEST_KEY = "sumit_chai_run_best";
function honkHorn() {
  if (!player.riding) { showUiToast("Press B to ride the bike first!"); return; }
  ensureAudio();
  if (audioCtx && audioCtx.state === "running") {
    playTone(440, 0.14, 0.055, "square");
    playTone(554.37, 0.14, 0.045, "sawtooth");
    setTimeout(() => { playTone(440, 0.16, 0.055, "square"); playTone(554.37, 0.16, 0.045, "sawtooth"); }, 160);
  }
  floatingTexts.push({ x: player.x, y: player.y - 36, text: "HONK! 🏍", life: 1.0 });
  burst(player.x - player.facing * 26, player.y + 4, ["#cfd6df", "#fff8d8"], 6, 42);
}
const game = { active: false, score: 0, time: 45, combo: 1, comboTimer: 0, hitCooldown: 0, items: [], wasRidingBefore: false, rushAnnounced: false, best: Number(localStorage.getItem(BEST_KEY) || 0) };
ghBest.textContent = game.best;
document.getElementById("ghStopBtn")?.addEventListener("click", () => stopGame(false));
document.getElementById("ghMuteBtn")?.addEventListener("click", () => musicBtn.click());
function spawnGameItem(kind) {
  const angle = Math.random() * Math.PI * 2;
  const rx = 240 + Math.random() * 440, ry = 180 + Math.random() * 240;
  const x = Math.max(185, Math.min(WORLD_W - 185, CENTER_X + Math.cos(angle) * rx));
  const y = Math.max(175, Math.min(WORLD_H - 175, CENTER_Y + Math.sin(angle) * ry));
  game.items.push({ x, y, kind: kind || (Math.random() < 0.25 ? "star" : "chai"), phase: Math.random() * 6 });
}
function updateGameHud() {
  ghScore.textContent = game.score;
  ghTime.textContent = `${Math.ceil(Math.max(0, game.time))}s`;
  ghTime.classList.toggle("gh-time-rush", game.active && game.time <= 15);
  ghBest.textContent = game.best;
  ghComboWrap.hidden = game.combo < 2;
  ghCombo.textContent = `x${game.combo}`;
}
function startGame() {
  game.active = true; game.score = 0; game.time = 45; game.combo = 1; game.comboTimer = 0; game.hitCooldown = 0; game.items = []; game.rushAnnounced = false;
  game.wasRidingBefore = player.riding;
  for (let i = 0; i < 6; i++) spawnGameItem(i === 0 ? "star" : "chai");
  if (!player.riding) toggleBike();
  gameBtn.classList.add("playing"); gameBtn.setAttribute("aria-pressed", "true"); gameBtn.textContent = "🎮 Stop";
  gameHud.hidden = false; hideToast(); updateGameHud();
  showUiToast("Chai Run started! Grab Chai & ★ Stars, dodge slimes!");
}
function stopGame(finished = false) {
  game.active = false; game.items = [];
  if (!game.wasRidingBefore && player.riding) toggleBike();
  gameBtn.classList.remove("playing"); gameBtn.setAttribute("aria-pressed", "false"); gameBtn.textContent = "🎮 Play";
  gameHud.hidden = true;
  if (finished) {
    let msg = `Time up! Score: ${game.score}`;
    if (game.score > game.best) { game.best = game.score; try { localStorage.setItem(BEST_KEY, String(game.best)); } catch {} msg += " — NEW BEST!"; }
    sfxFanfare(); burst(player.x, player.y - 16, ["#ffe58a", "#e27d67", "#7ce2b6", "#8aa4ff"], 32, 115);
    showToast(`${msg} (Click Play to beat it!)`, null, 5000);
  }
  updateGameHud();
}
function toggleGame() { if (game.active) stopGame(false); else startGame(); }
gameBtn.addEventListener("click", toggleGame);

function drawGameItem(it, time) {
  const bob = Math.sin(time * 5 + it.phase) * 4;
  ctx.fillStyle = "rgba(23,32,24,0.22)"; ctx.beginPath(); ctx.ellipse(it.x, it.y + 10, 11, 4, 0, 0, Math.PI * 2); ctx.fill();
  if (it.kind === "star") {
    ctx.fillStyle = "rgba(255, 229, 138, 0.35)"; ctx.beginPath(); ctx.arc(it.x, it.y + bob, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffe58a"; ctx.strokeStyle = "#5c3d0c"; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 === 0 ? 10 : 4.5, a = -Math.PI / 2 + (Math.PI / 5) * i; if (i === 0) ctx.moveTo(it.x + Math.cos(a) * r, it.y + bob + Math.sin(a) * r); else ctx.lineTo(it.x + Math.cos(a) * r, it.y + bob + Math.sin(a) * r); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    ctx.fillStyle = "rgba(255, 200, 120, 0.28)"; ctx.beginPath(); ctx.arc(it.x, it.y + bob, 14, 0, Math.PI * 2); ctx.fill();
    // Steaming clay kulhad chai cup
    ctx.fillStyle = "#c97a4a"; ctx.strokeStyle = "#2b1c12"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(it.x - 7, it.y - 4 + bob); ctx.lineTo(it.x + 7, it.y - 4 + bob); ctx.lineTo(it.x + 5, it.y + 8 + bob); ctx.lineTo(it.x - 5, it.y + 8 + bob); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#5c3317"; ctx.fillRect(it.x - 5, it.y - 3 + bob, 10, 3);
    const s = (time * 16 + it.phase * 3) % 10;
    ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.fillRect(it.x - 3, it.y - 8 - s + bob, 2, 4); ctx.fillRect(it.x + 2, it.y - 10 - s * 0.8 + bob, 2, 4);
  }
}

function drawSheep(s, time) {
  const dir = s.dir >= 0 ? 1 : -1;
  const moving = s.wait <= 0;
  const bob = moving ? Math.abs(Math.sin(time * 10 + s.x * 0.1)) * -2.8 : Math.sin(time * 2.2 + s.x * 0.05) * 0.8;
  ctx.save();
  ctx.translate(Math.round(s.x), Math.round(s.y));
  ctx.fillStyle = "rgba(18,28,22,0.28)";
  ctx.beginPath(); ctx.ellipse(0, 10, 19, 6.5, 0, 0, Math.PI * 2); ctx.fill();
  const img = SPRITES.sheep;
  if (img && img.complete && img.naturalWidth > 0) {
    const d = SPRITE_DEFS.sheep;
    if (dir < 0) ctx.scale(-1, 1);
    ctx.drawImage(img, Math.round(-d.w / 2), Math.round(12 - d.h + bob), d.w, d.h);
  } else {
    ctx.fillStyle = "#fffdf5"; ctx.beginPath(); ctx.arc(0, -2 + bob, 11, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawSlime(sl, time) {
  const bounce = Math.abs(Math.sin(time * 3.6 + sl.phase));
  const hop = bounce * 8;
  const sx = 1 + (1 - bounce) * 0.16;
  const sy = 1 - (1 - bounce) * 0.14;
  ctx.save();
  ctx.translate(Math.round(sl.x), Math.round(sl.y));
  ctx.fillStyle = "rgba(16,32,40,0.3)";
  ctx.beginPath(); ctx.ellipse(0, 8, 14 - bounce * 3, 4.8, 0, 0, Math.PI * 2); ctx.fill();
  const img = SPRITES.slime;
  ctx.translate(0, -hop + 6);
  ctx.scale(sx, sy);
  if (img && img.complete && img.naturalWidth > 0) {
    const d = SPRITE_DEFS.slime;
    ctx.drawImage(img, Math.round(-d.w / 2), Math.round(-d.h), d.w, d.h);
  } else {
    ctx.fillStyle = "#5cc6f0"; ctx.beginPath(); ctx.arc(0, -10, 10, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawSnowman(x, y, elapsed, time) {
  const grow = Math.min(1, 0.35 + elapsed * 0.45);
  const pop = 1 + Math.sin(Math.min(1, elapsed * 1.6) * Math.PI) * 0.08 * (elapsed < 1.2 ? 1 : 0);
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.fillStyle = "rgba(24,48,72,0.28)";
  ctx.beginPath(); ctx.ellipse(0, 10, 22 * grow, 7 * grow, 0, 0, Math.PI * 2); ctx.fill();
  const img = SPRITES.snowman;
  if (img && img.complete && img.naturalWidth > 0) {
    const d = SPRITE_DEFS.snowman;
    const w = d.w * grow * pop, h = d.h * grow * pop;
    ctx.drawImage(img, Math.round(-w / 2), Math.round(11 - h), Math.round(w), Math.round(h));
  } else {
    ctx.fillStyle = "#f4faff"; ctx.beginPath(); ctx.arc(0, -8, 12 * grow, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawPeacock(x, y, time) {
  const sway = Math.sin(time * 2.4) * 0.03;
  const bob = Math.sin(time * 3.0) * 1.2;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.fillStyle = "rgba(16,36,30,0.3)";
  ctx.beginPath(); ctx.ellipse(0, 10, 24, 7.5, 0, 0, Math.PI * 2); ctx.fill();
  // Subtle iridescent shimmer aura behind fanned tail
  const pg = ctx.createRadialGradient(0, -28, 6, 0, -28, 44);
  pg.addColorStop(0, "rgba(46, 204, 182, 0.22)"); pg.addColorStop(1, "rgba(46, 204, 182, 0)");
  ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, -28, 44, 0, Math.PI * 2); ctx.fill();
  const img = SPRITES.peacock;
  ctx.rotate(sway);
  if (img && img.complete && img.naturalWidth > 0) {
    const d = SPRITE_DEFS.peacock;
    ctx.drawImage(img, Math.round(-d.w / 2), Math.round(12 - d.h + bob), d.w, d.h);
  }
  ctx.restore();
}
function drawPlayer(time, isDark) {
  const isIdleScene = !player.walking && !player.riding && !game.active && idleTimer >= IDLE_THRESHOLD && ["snow", "rain", "coffee"].includes(islandWeather);
  const bob = player.walking ? Math.abs(Math.sin(time * (player.riding ? 22 : 12))) * -3.2 : Math.sin(time * 2.6) * 0.9;
  const tilt = player.walking && !player.riding ? Math.sin(time * 12) * 0.05 : 0;
  ctx.fillStyle = "rgba(18,28,22,0.34)";
  ctx.beginPath(); ctx.ellipse(player.x, player.y + 11, player.riding ? 36 : 16, player.riding ? 9 : 6, 0, 0, Math.PI * 2); ctx.fill();

  if (player.riding) {
    const f = player.facing;
    if (isDark) {
      const hg = ctx.createRadialGradient(player.x + f * 52, player.y - 4, 8, player.x + f * 96, player.y - 4, 92);
      hg.addColorStop(0, "rgba(255, 240, 170, 0.42)"); hg.addColorStop(1, "rgba(255, 240, 170, 0)");
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.moveTo(player.x + f * 36, player.y - 14); ctx.lineTo(player.x + f * 155, player.y - 46); ctx.lineTo(player.x + f * 155, player.y + 26); ctx.closePath(); ctx.fill();
    }
    const img = SPRITES.player_bike;
    ctx.save();
    ctx.translate(Math.round(player.x), Math.round(player.y + 12 + bob * 0.4));
    if (f < 0) ctx.scale(-1, 1);
    if (img && img.complete && img.naturalWidth > 0) {
      const d = SPRITE_DEFS.player_bike;
      ctx.drawImage(img, Math.round(-d.w / 2), Math.round(-d.h), d.w, d.h);
    }
    ctx.restore();
  } else {
    const img = SPRITES.player_walk;
    ctx.save();
    ctx.translate(Math.round(player.x), Math.round(player.y + 12 + bob));
    ctx.rotate(tilt);
    if (player.cheerTimer > 0) ctx.translate(0, -Math.abs(Math.sin(time * 16)) * 8);
    if (player.facing < 0) ctx.scale(-1, 1);
    if (img && img.complete && img.naturalWidth > 0) {
      const d = SPRITE_DEFS.player_walk;
      ctx.drawImage(img, Math.round(-d.w / 2), Math.round(-d.h), d.w, d.h);
    } else {
      drawPixelPortrait(ctx, 0, -24, 2.2, 0, player.cheerTimer > 0, 1);
    }
    ctx.restore();

    if (isIdleScene && islandWeather === "rain") {
      // Stylish umbrella held overhead + soft rain splash ripple
      const rPulse = (time * 18) % 20;
      ctx.strokeStyle = "rgba(210,242,255,0.68)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(player.x, player.y + 12, 10 + rPulse, 3.5 + rPulse * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.save();
      ctx.translate(Math.round(player.x), Math.round(player.y + bob));
      ctx.strokeStyle = "#2b2114"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(10, -26); ctx.lineTo(10, -82); ctx.stroke();
      const ug = ctx.createRadialGradient(4, -76, 4, 10, -68, 30);
      ug.addColorStop(0, "#ff7b7b"); ug.addColorStop(1, "#b82d2d");
      ctx.fillStyle = ug;
      ctx.beginPath(); ctx.arc(10, -68, 28, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#ffe066";
      ctx.beginPath(); ctx.arc(10, -68, 28, Math.PI * 1.32, Math.PI * 1.68); ctx.lineTo(10, -68); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#181d22"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(10, -68, 28, Math.PI, 0); ctx.stroke();
      ctx.restore();
    } else if (isIdleScene && islandWeather === "coffee") {
      // Steaming ceramic filter coffee cup with curling warm aroma wisps
      const sip = Math.sin(time * 2.2) > 0.4 ? -6 : 0;
      const cx = Math.round(player.x + player.facing * 22), cy = Math.round(player.y - 34 + bob + sip);
      ctx.fillStyle = "#261810"; ctx.beginPath(); ctx.roundRect(cx - 7, cy - 6, 14, 13, 3); ctx.fill();
      ctx.fillStyle = "#d9824f"; ctx.beginPath(); ctx.roundRect(cx - 5.5, cy - 4.5, 11, 10, 2); ctx.fill();
      ctx.fillStyle = "#542c11"; ctx.fillRect(cx - 4.5, cy - 3.5, 9, 3);
      for (let i = 0; i < 2; i++) {
        const st = ((time * 16 + i * 9) % 18);
        ctx.strokeStyle = `rgba(255,250,240,${(1 - st / 18) * 0.85})`; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cx - 2 + i * 4, cy - 8 - st); ctx.quadraticCurveTo(cx + Math.sin(time * 4 + i) * 5, cy - 14 - st, cx - 1 + i * 3, cy - 20 - st); ctx.stroke();
      }
    } else if (isIdleScene && islandWeather === "snow") {
      // Soft wispy cold-breath cloud rising gently
      const puff = (time * 1.15) % 1;
      const bg = ctx.createRadialGradient(player.x + player.facing * (14 + puff * 14), player.y - 54 - puff * 10, 1, player.x + player.facing * (14 + puff * 14), player.y - 54 - puff * 10, 5 + puff * 5);
      bg.addColorStop(0, `rgba(245,251,255,${(1 - puff) * 0.68})`); bg.addColorStop(1, "rgba(245,251,255,0)");
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(player.x + player.facing * (14 + puff * 14), player.y - 54 - puff * 10, 5 + puff * 5, 0, Math.PI * 2); ctx.fill();
    }
  }
}
function drawMinimap() {
  const w = mmCanvas.width, h = mmCanvas.height; mmCtx.fillStyle = "#2b636b"; mmCtx.fillRect(0, 0, w, h);
  mmCtx.fillStyle = "#87b952"; mmCtx.fillRect(10, 10, w - 20, h - 20);
  mmCtx.strokeStyle = "#c7ba80"; mmCtx.lineWidth = 2; mmCtx.strokeRect(18, 18, w - 36, h - 36);
  buildings.forEach((b) => { mmCtx.fillStyle = visitedRooms.has(b.id) ? "#34d399" : "#fff8d8"; mmCtx.fillRect((b.x / WORLD_W) * w - 4, (b.y / WORLD_H) * h - 4, 8, 8); });
  orbs.filter((o) => !o.collected).forEach((o) => { mmCtx.fillStyle = "#ffe58a"; mmCtx.beginPath(); mmCtx.arc((o.x / WORLD_W) * w, (o.y / WORLD_H) * h, 2.3, 0, Math.PI * 2); mmCtx.fill(); });
  mmCtx.fillStyle = "#e27d67"; mmCtx.beginPath(); mmCtx.arc((player.x / WORLD_W) * w, (player.y / WORLD_H) * h, 3.5, 0, Math.PI * 2); mmCtx.fill();
}

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05); lastTime = now; const time = now / 1000;
  if (!islandView.hidden) {
    zoom += (targetZoom - zoom) * 0.14; if (player.cheerTimer > 0) player.cheerTimer -= dt;
    let mx = 0, my = 0;
    if (keys["w"] || keys["arrowup"] || touchDirs.up) my -= 1;
    if (keys["s"] || keys["arrowdown"] || touchDirs.down) my += 1;
    if (keys["a"] || keys["arrowleft"] || touchDirs.left) mx -= 1;
    if (keys["d"] || keys["arrowright"] || touchDirs.right) mx += 1;
    if (mx !== 0 || my !== 0) {
      player.targetX = null; player.targetY = null; pendingRoom = null; if (mx !== 0) player.facing = mx > 0 ? 1 : -1;
      const len = Math.hypot(mx, my), next = clampToIsland(player.x + (mx / len) * player.speed * dt, player.y + (my / len) * player.speed * dt);
      player.x = next.x; player.y = next.y; player.walking = true;
    } else if (player.targetX !== null && player.targetY !== null) {
      const dx = player.targetX - player.x, dy = player.targetY - player.y, d = Math.hypot(dx, dy);
      if (Math.abs(dx) > 1) player.facing = dx > 0 ? 1 : -1;
      if (d < 8) { player.x = player.targetX; player.y = player.targetY; player.targetX = null; player.targetY = null; player.walking = false; if (pendingRoom) { const toOpen = pendingRoom; pendingRoom = null; hideToast(); openRoom(toOpen); } }
      else { player.x += (dx / d) * player.speed * dt; player.y += (dy / d) * player.speed * dt; player.walking = true; }
    } else player.walking = false;

    if (!player.walking && !player.riding && !game.active && roomModal.hidden) {
      idleTimer += dt;
    } else {
      idleTimer = 0;
    }

    if (player.walking) {
      player.stepTimer -= dt;
      if (player.stepTimer <= 0) {
        player.stepTimer = player.riding ? 0.08 : 0.16;
        particles.push({ x: player.x - (player.riding ? player.facing * 20 : 0), y: player.y + 8, vx: player.riding ? -player.facing * 35 : (Math.random() - 0.5) * 18, vy: -10, life: 0.42, color: player.riding ? "#cfd6df" : "#efe6cc", size: player.riding ? 5 : 4 });
      }
    }
    orbs.forEach((o) => {
      if (o.collected) return;
      if (Math.hypot(player.x - o.x, player.y - o.y) < 30) {
        o.collected = true; updateProgress(); sfxPickup(); burst(o.x, o.y, ["#ffe58a", "#fff8d8", "#7ce2b6"], 16, 72);
        floatingTexts.push({ x: o.x, y: o.y - 12, text: `★ ${o.short}`, life: 1.3 });
        const count = getCollectedCount();
        if (count === orbs.length) { sfxFanfare(); burst(player.x, player.y - 16, ["#ffe58a", "#e27d67", "#7ce2b6", "#8aa4ff"], 36, 120); showToast("🎉 All 6 Adventure Badges collected! Ready for the next summit!", null, 5200); }
        else showUiToast(`Collected ★ ${o.label} (${count}/6)`);
      }
    });
    if (campfireLit && Math.random() < 0.16) particles.push({ x: campfire.x + (Math.random() - 0.5) * 8, y: campfire.y - 10, vx: (Math.random() - 0.5) * 10, vy: -26 - Math.random() * 18, life: 0.65, color: Math.random() > 0.4 ? "#ff9e42" : "#ffe58a", size: 3 });
    // Mini-game logic: Himalayan Chai Run
    if (game.active) {
      game.time -= dt;
      const isRush = game.time <= 15;
      if (isRush && !game.rushAnnounced) {
        game.rushAnnounced = true;
        spawnGameItem("star"); spawnGameItem("chai");
        floatingTexts.push({ x: player.x, y: player.y - 42, text: "FINAL 15s RUSH!", life: 1.5 });
        showUiToast("Final 15s Rush! Extra ★ Star & Chai spawned!");
      }
      if (game.comboTimer > 0) { game.comboTimer -= dt; if (game.comboTimer <= 0) game.combo = 1; }
      if (game.hitCooldown > 0) game.hitCooldown -= dt;
      for (let i = game.items.length - 1; i >= 0; i--) {
        const it = game.items[i];
        if (Math.hypot(player.x - it.x, player.y - it.y) < 34) {
          const pts = (it.kind === "star" ? 25 : 10) * game.combo;
          game.score += pts;
          game.combo = Math.min(5, game.combo + 1);
          game.comboTimer = 4.2;
          sfxPickup();
          burst(it.x, it.y, it.kind === "star" ? ["#ffe58a", "#fff8d8"] : ["#c97a4a", "#ffe58a"], 12, 70);
          floatingTexts.push({ x: it.x, y: it.y - 12, text: `+${pts}`, life: 0.9 });
          game.items.splice(i, 1);
          spawnGameItem();
        }
      }
      const slimeMult = isRush ? 1.5 : 1;
      slimes.forEach((sl) => {
        // Gentle patrol during mini-game (faster in final 15s!)
        sl.x += Math.cos(time * 0.9 + sl.phase) * 32 * slimeMult * dt;
        sl.y += Math.sin(time * 1.1 + sl.phase) * 26 * slimeMult * dt;
        if (game.hitCooldown <= 0 && Math.hypot(player.x - sl.x, player.y - sl.y) < 28) {
          game.hitCooldown = 1.1; game.combo = 1; game.time = Math.max(0, game.time - 2);
          floatingTexts.push({ x: player.x, y: player.y - 18, text: "-2s!", life: 0.9 });
          if (musicOn) { ensureAudio(); playTone(140, 0.16, 0.05, "sawtooth"); }
          burst(player.x, player.y, ["#52b6e6", "#e27d67"], 10, 60);
        }
      });
      if (game.time <= 0) stopGame(true);
      else updateGameHud();
    }
    nearbyBuilding = game.active ? null : (buildings.find((b) => Math.hypot(player.x - b.doorX, player.y - b.doorY) < 44) || null);
    if (!pendingRoom && roomModal.hidden) { if (nearbyBuilding) showToast(`Press Enter — ${nearbyBuilding.label}`, nearbyBuilding.id); else if (!worldToast.hidden && worldToast.textContent.startsWith("Press Enter")) hideToast(); }
    sheep.forEach((s) => {
      if (s.wait > 0) { s.wait -= dt; return; }
      const dx = s.tx - s.x, dy = s.ty - s.y, d = Math.hypot(dx, dy);
      if (d < 4) {
        s.wait = 1.6 + Math.random() * 2;
        let nx = 480, ny = 420;
        for (let tries = 0; tries < 10; tries++) {
          nx = 460 + Math.random() * 520; ny = 415 + Math.random() * 145;
          if (Math.hypot(nx - CENTER_X, ny - CENTER_Y) > 105 && Math.hypot(nx - campfire.x, ny - campfire.y) > 70 && Math.hypot(nx - boombox.x, ny - boombox.y) > 70) break;
        }
        s.tx = nx; s.ty = ny;
      } else { s.dir = dx >= 0 ? 1 : -1; s.x += (dx / d) * 26 * dt; s.y += (dy / d) * 26 * dt; }
    });
    for (let i = particles.length - 1; i >= 0; i--) { const p = particles[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 45 * dt; p.life -= dt * 1.25; if (p.life <= 0) particles.splice(i, 1); }
    for (let i = floatingTexts.length - 1; i >= 0; i--) { const ft = floatingTexts[i]; ft.y -= 28 * dt; ft.life -= dt * 0.85; if (ft.life <= 0) floatingTexts.splice(i, 1); }
    drawIsland(time); drawMinimap();
    buildings.forEach((b) => { const topOffset = b.style === "citadel" ? 148 : b.style === "hall" ? 108 : b.style === "tower" ? 98 : 88; const pos = worldToScreen(b.x, b.y - topOffset), el = labelEls[b.id]; el.style.left = `${pos.x}px`; el.style.top = `${pos.y}px`; el.classList.toggle("active", Boolean(nearbyBuilding && nearbyBuilding.id === b.id)); });
    const tPos = worldToScreen(travelSign.x, travelSign.y - 38); travelLabelEl.style.left = `${tPos.x}px`; travelLabelEl.style.top = `${tPos.y}px`;
  }
  requestAnimationFrame(loop);
}
/* Command Palette (Ctrl+K / Cmd+K) */
const cmdPalette = document.getElementById("cmdPalette"), cmdInput = document.getElementById("cmdInput"), cmdList = document.getElementById("cmdList");
let cmdFiltered = [], cmdSelIdx = 0;
function getCmdActions() {
  return [
    { label: "Open Analytics Mini-Lab (Charts)", cat: "Interactive", run: () => openRoom("analytics") },
    { label: "Launch 9-Center Ops Crisis Simulator", cat: "Interactive", run: () => openRoom("simulator") },
    { label: "Open India Travel Atlas (30 Cities)", cat: "Explore", run: () => openRoom("travel") },
    { label: "Let it Snow on Island (Kashmir)", cat: "Weather", run: () => setIslandWeather("snow", true) },
    { label: "Monsoon Rain + Peacock & Rainbow (Meghalaya)", cat: "Weather", run: () => setIslandWeather("rain", true) },
    { label: "Coffee Morning on Island (Karnataka)", cat: "Weather", run: () => setIslandWeather("coffee", true) },
    { label: "Festival Lanterns on Island (Mumbai/Kolkata)", cat: "Weather", run: () => setIslandWeather("festival", true) },
    { label: "Trigger Idle Scene Now (Skip 10s Wait)", cat: "Interactive", run: () => { if (islandView.hidden) enterIsland(); if (player.riding) toggleBike(); if (!["snow", "rain", "coffee"].includes(islandWeather)) setIslandWeather("snow", false); idleTimer = IDLE_THRESHOLD + 2.5; showUiToast("Idle scene triggered!"); } },
    { label: "Clear Island Weather", cat: "Weather", run: () => setIslandWeather("clear", false) },
    { label: "Reset Island Progress (Badges & Rooms)", cat: "Island", run: () => {
      visitedRooms.clear();
      orbs.forEach((o) => { o.collected = false; });
      try { localStorage.removeItem(VISITED_KEY); localStorage.removeItem(BADGES_KEY); } catch {}
      updateProgress();
      showUiToast("Island progress reset! Ready to explore again.");
    } },
    { label: "Open Impact Citadel", cat: "Portfolio", run: () => openRoom("impact") },
    { label: "Open Experience Hall (11 Roles)", cat: "Portfolio", run: () => openRoom("experience") },
    { label: "Open Credentials & 12 Certs", cat: "Portfolio", run: () => openRoom("credentials") },
    { label: "Open About & Contact", cat: "Portfolio", run: () => openRoom("about") },
    { label: game.active ? "Stop Chai Run Mini-Game" : "Play Chai Run Mini-Game (G)", cat: "Game", run: () => { if (islandView.hidden) enterIsland(); toggleGame(); } },
    { label: player.riding ? "Park Motorcycle (B)" : "Ride Motorcycle (B)", cat: "Island", run: () => { if (islandView.hidden) enterIsland(); toggleBike(); } },
    { label: "Cycle Day / Sunset / Night", cat: "Island", run: () => timeBtn.click() },
    { label: islandView.hidden ? "Switch to Interactive Island" : "Switch to Standard Editorial View", cat: "View", run: () => { if (islandView.hidden) enterIsland(); else document.getElementById("exitBtn").click(); } },
    { label: `Download Resume PDF`, cat: "Action", run: () => { const a = document.createElement("a"); a.href = PROFILE.resumePdf; a.download = "Sumit_Kumar_Sharma_Resume.pdf"; a.click(); showUiToast("Downloading Resume PDF..."); } },
    { label: `Chat on WhatsApp`, cat: "Contact", run: () => window.open(PROFILE.whatsapp, "_blank", "noopener") },
    { label: `Open GitHub Repository`, cat: "Contact", run: () => window.open(PROFILE.github, "_blank", "noopener") },
    { label: `Copy Email (${PROFILE.email})`, cat: "Contact", run: async () => { try { await navigator.clipboard.writeText(PROFILE.email); showUiToast(`Copied ${PROFILE.email}`); } catch { showUiToast(PROFILE.email); } } },
    { label: "Print / Save PDF", cat: "Action", run: () => { if (!islandView.hidden) document.getElementById("exitBtn").click(); setTimeout(() => window.print(), 120); } }
  ];
}
function renderCmdList() {
  if (!cmdList) return;
  if (!cmdFiltered.length) { cmdList.innerHTML = `<div class="cmd-empty">No matching commands.</div>`; return; }
  cmdList.innerHTML = cmdFiltered.map((a, i) => `<button type="button" class="cmd-item${i === cmdSelIdx ? " selected" : ""}" data-cmd-idx="${i}"><span>${a.label}</span><span class="cmd-item-cat">${a.cat}</span></button>`).join("");
  cmdList.querySelectorAll("[data-cmd-idx]").forEach((btn) => btn.addEventListener("click", () => { const act = cmdFiltered[Number(btn.dataset.cmdIdx)]; closeCmdPalette(); act.run(); }));
}
function openCmdPalette() {
  if (!cmdPalette) return;
  cmdFiltered = getCmdActions(); cmdSelIdx = 0; cmdInput.value = "";
  renderCmdList(); cmdPalette.hidden = false;
  setTimeout(() => cmdInput.focus(), 10);
}
function closeCmdPalette() { if (cmdPalette) cmdPalette.hidden = true; }
if (cmdInput) cmdInput.addEventListener("input", () => {
  const q = cmdInput.value.trim().toLowerCase();
  cmdFiltered = getCmdActions().filter((a) => a.label.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q));
  cmdSelIdx = 0; renderCmdList();
});
document.getElementById("cmdBtn")?.addEventListener("click", openCmdPalette);
document.getElementById("stdCmdBtn")?.addEventListener("click", openCmdPalette);
document.getElementById("cmdBackdrop")?.addEventListener("click", closeCmdPalette);
document.getElementById("cmdCloseBtn")?.addEventListener("click", closeCmdPalette);

/* One-Time Welcome Pill */
const welcomePill = document.getElementById("welcomePill"), WELCOME_KEY = "sumit_seen_welcome";
if (welcomePill) {
  let seen = false;
  try { seen = localStorage.getItem(WELCOME_KEY) === "1"; } catch {}
  if (!seen) welcomePill.hidden = false;
  document.getElementById("welcomeCloseBtn")?.addEventListener("click", () => {
    welcomePill.hidden = true;
    try { localStorage.setItem(WELCOME_KEY, "1"); } catch {}
  });
}

requestAnimationFrame(loop);
