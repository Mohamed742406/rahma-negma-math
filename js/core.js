/* ===== النواة: الحالة + الصوت + الكونفيتي + النجوم ===== */

const AppState = {
  stars: 0,
  completed: {},      // stationId -> true
  boards: {},         // boardKey -> {labelDone, marks:[], table:{}, tableDone}
  currentStation: "nalahaz"
};

function loadState() {
  try {
    const raw = localStorage.getItem("mathL1");
    if (raw) {
      const s = JSON.parse(raw);
      AppState.stars = s.stars || 0;
      AppState.completed = s.completed || {};
    }
  } catch (e) { /* ignore */ }
}
function saveState() {
  try {
    localStorage.setItem("mathL1", JSON.stringify({
      stars: AppState.stars, completed: AppState.completed
    }));
  } catch (e) { /* ignore */ }
}

function boardState(key) {
  if (!AppState.boards[key]) {
    AppState.boards[key] = { labelDone: false, marks: [], table: {}, done: false };
  }
  return AppState.boards[key];
}

/* ===== النجوم ===== */
function addStars(n) {
  AppState.stars += n;
  saveState();
  const el = document.getElementById("stars-count");
  el.textContent = AppState.stars;
  const box = document.getElementById("stars-box");
  box.classList.remove("pop"); void box.offsetWidth; box.classList.add("pop");
}

/* ===== الصوت: Gacrux أولًا ثم صوت المتصفح احتياطي ===== */
let currentAudio = null;
function speakTTS(text, btn) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ar-EG"; u.rate = 0.95; u.pitch = 1.15;
  if (btn) { btn.classList.add("playing"); u.onend = u.onerror = () => btn.classList.remove("playing"); }
  speechSynthesis.speak(u);
}
function playClip(id, btn) {
  const text = CLIPS[id];
  if (!text) return;
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  const a = new Audio("./audio/" + id + ".mp3");
  currentAudio = a;
  if (btn) btn.classList.add("playing");
  const stop = () => { if (btn) btn.classList.remove("playing"); if (currentAudio === a) currentAudio = null; };
  a.onended = stop;
  a.onerror = () => { stop(); speakTTS(text, btn); };  // الملف مش موجود؟ صوت المتصفح احتياطي
  const p = a.play();
  if (p && p.catch) p.catch(() => { stop(); speakTTS(text, btn); });
}
function speakText(text, btn) {  // لأي نص مش متسجل
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  speakTTS(text, btn);
}

/* ===== أصوات النجاح (WebAudio) ===== */
function ding(ok) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = "sine";
    const now = ctx.currentTime;
    if (ok) {
      o.frequency.setValueAtTime(660, now);
      o.frequency.setValueAtTime(880, now + 0.12);
    } else {
      o.frequency.setValueAtTime(300, now);
      o.frequency.setValueAtTime(220, now + 0.15);
    }
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    o.start(now); o.stop(now + 0.4);
  } catch (e) { /* ignore */ }
}

/* ===== كونفيتي ===== */
const Confetti = (() => {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  let parts = [], raf = null;
  const COLORS = ["#f97316","#fbbf24","#34d399","#38bdf8","#f472b6","#a78bfa","#f43f5e"];
  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  addEventListener("resize", resize); resize();
  function burst(n) {
    for (let i = 0; i < n; i++) {
      parts.push({
        x: innerWidth / 2 + (Math.random() - .5) * innerWidth * .6,
        y: -20 - Math.random() * 80,
        vx: (Math.random() - .5) * 4,
        vy: 2 + Math.random() * 4,
        s: 6 + Math.random() * 8,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        r: Math.random() * Math.PI,
        vr: (Math.random() - .5) * .2,
        shape: Math.random() < .3 ? "star" : "rect"
      });
    }
    if (!raf) tick();
  }
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts = parts.filter(p => p.y < canvas.height + 30);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      if (p.shape === "star") { ctx.font = p.s + 10 + "px serif"; ctx.fillText("★", -6, 4); }
      else ctx.fillRect(-p.s/2, -p.s/2, p.s, p.s * .6);
      ctx.restore();
    }
    raf = parts.length ? requestAnimationFrame(tick) : null;
    if (!raf) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  return { small: () => burst(35), big: () => { burst(120); setTimeout(() => burst(120), 350); } };
})();

/* ===== أدوات مساعدة ===== */
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function rand(arr) { return arr[(Math.random() * arr.length) | 0]; }
function speakBtn(clipId, fallbackText) {
  const b = el("button", "speak-btn", "🔊");
  b.title = "اسمعي";
  b.onclick = () => clipId ? playClip(clipId) : speakText(fallbackText, b);
  return b;
}
function catOf(board, id) { return board.categories.find(c => c.id === id); }
function emojiOf(board, id) { const c = catOf(board, id); return c ? c.emoji : id; }

/* لوحة الأرقام */
const Keypad = (() => {
  const overlay = document.getElementById("keypad-overlay");
  const grid = document.getElementById("keypad-grid");
  const title = document.getElementById("keypad-title");
  let cb = null;
  [1,2,3,4,5,6,7,8,9,0].forEach(d => {
    const b = el("button", "", d);
    b.onclick = () => { overlay.hidden = true; if (cb) cb(d); };
    grid.appendChild(b);
  });
  document.getElementById("keypad-close").onclick = () => { overlay.hidden = true; };
  overlay.addEventListener("click", e => { if (e.target === overlay) overlay.hidden = true; });
  return {
    open(label, fn) { title.textContent = label; cb = fn; overlay.hidden = false; }
  };
})();

/* شهادة */
function showCertificate() {
  document.getElementById("cert-stars").textContent = "⭐".repeat(Math.min(10, Math.max(3, Math.round(AppState.stars / 5)))) + " " + AppState.stars + " نجمة";
  document.getElementById("certificate-overlay").hidden = false;
  Confetti.big();
  playClip("l1-final");
}
