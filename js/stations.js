/* ===== عرض المحطات ===== */

const content = document.getElementById("station-content");
const nav = document.getElementById("stations-nav");

function renderNav() {
  nav.innerHTML = "";
  STATIONS.forEach(s => {
    const b = document.createElement("button");
    b.className = "station-tab" + (s.id === AppState.currentStation ? " active" : "") + (AppState.completed[s.id] ? " done" : "");
    b.dataset.color = s.color;
    b.innerHTML = `<span class="tab-ico">${s.icon}</span> ${s.title} <span class="tab-state">${AppState.completed[s.id] ? "✅" : ""}</span>`;
    b.onclick = () => { AppState.currentStation = s.id; renderNav(); renderStation(s.id); };
    nav.appendChild(b);
  });
}

function heroCard(st, subtitle) {
  const c = el("section", "card");
  c.style.setProperty("--accent", "var(--" + st.color + ")");
  const row = el("div", "station-hero");
  row.appendChild(el("div", "hero-badge", st.icon));
  const t = el("div", "");
  t.appendChild(el("h2", "", st.title));
  t.appendChild(el("p", "", subtitle + " · " + st.page));
  row.appendChild(t);
  c.appendChild(row);
  return c;
}

function speechCard(charKey, clipId, text, accent) {
  const c = el("section", "card");
  if (accent) c.style.setProperty("--accent", accent);
  const row = el("div", "speech-row");
  row.appendChild(el("div", "speech-avatar", CHARACTERS[charKey].face));
  const b = el("div", "speech-bubble " + charKey);
  b.appendChild(el("span", "who", CHARACTERS[charKey].name + " " + CHARACTERS[charKey].role));
  b.appendChild(el("div", "", text));
  const r = el("div", ""); r.style.marginTop = "6px";
  r.appendChild(speakBtn(clipId, text));
  b.appendChild(r);
  row.appendChild(b);
  c.appendChild(row);
  return c;
}

function navButtons(prevId, nextId) {
  const d = el("div", "nav-buttons");
  if (prevId) {
    const b = el("button", "btn ghost", "→ المحطة اللي قبلها");
    b.onclick = () => { AppState.currentStation = prevId; renderNav(); renderStation(prevId); scrollTo({top:0,behavior:"smooth"}); };
    d.appendChild(b);
  } else d.appendChild(el("span"));
  if (nextId) {
    const b = el("button", "btn primary", "المحطة التالية ←");
    b.onclick = () => { AppState.currentStation = nextId; renderNav(); renderStation(nextId); scrollTo({top:0,behavior:"smooth"}); };
    d.appendChild(b);
  }
  return d;
}

/* ===== محطة نلاحظ ===== */
function renderNalahaz() {
  const st = STATIONS[0];
  content.appendChild(heroCard(st, "نفتكر ونلاحظ"));
  content.appendChild(speechCard("noha", "l1-welcome", NALAHAZ.intro, "var(--orange)"));

  // قاعدة الترتيب + العرض التوضيحي
  const rc = el("section", "card");
  rc.style.setProperty("--accent", "var(--orange)");
  rc.appendChild(el("div", "section-title", '<span class="st-emoji">🧠</span> ' + NALAHAZ.ruleTitle));
  const rp = el("p", "", NALAHAZ.rule);
  rp.style.cssText = "margin-top:8px;font-weight:700;line-height:2;font-size:1.05rem";
  rc.appendChild(rp);
  const ra = el("div", ""); ra.style.marginTop = "6px";
  ra.appendChild(speakBtn("l1-s1-rule"));
  rc.appendChild(ra);

  const demo = el("div", "demo-board");
  const pics = el("div", "demo-pics");
  const demoPics = [
    { id: "straw", e: "🍓" }, { id: "melon", e: "🍈" }, { id: "straw", e: "🍓" },
    { id: "orange", e: "🍊" }, { id: "melon", e: "🍈" }
  ];
  const picEls = demoPics.map(p => { const d = el("div", "demo-pic", p.e); pics.appendChild(d); return d; });
  demo.appendChild(pics);
  const grid = el("div", "demo-grid");
  const demoCols = [
    { id: "straw", name: "فراولة", e: "🍓", n: 2, color: "#e11d48" },
    { id: "melon", name: "شمام", e: "🍈", n: 2, color: "#f59e0b" },
    { id: "orange", name: "برتقالة", e: "🍊", n: 1, color: "#fb923c" }
  ];
  const colSquares = {};
  demoCols.forEach(c => {
    const col = el("div", "demo-col");
    colSquares[c.id] = [];
    for (let i = 0; i < 3; i++) { const s = el("div", "demo-sq"); col.appendChild(s); colSquares[c.id].push(s); }
    col.appendChild(el("div", "demo-col-label", c.e));
    col.appendChild(el("div", "demo-col-name", c.name));
    grid.appendChild(col);
  });
  demo.appendChild(grid);
  rc.appendChild(demo);

  let demoTimer = null;
  function runDemo() {
    clearTimeout(demoTimer);
    picEls.forEach(p => p.classList.remove("marked"));
    demoCols.forEach(c => colSquares[c.id].forEach(s => { s.classList.remove("filled"); s.style.background = "#fff"; }));
    const fillIdx = { straw: 0, melon: 0, orange: 0 };
    let i = 0;
    function step() {
      if (i >= demoPics.length) return;
      const p = demoPics[i];
      picEls[i].classList.add("marked");
      const sq = colSquares[p.id][fillIdx[p.id]++];
      sq.classList.add("filled"); sq.style.background = demoCols.find(c => c.id === p.id).color;
      ding(true);
      i++;
      demoTimer = setTimeout(step, 750);
    }
    demoTimer = setTimeout(step, 500);
  }
  const dc = el("div", "demo-controls");
  const playB = el("button", "btn primary", "▶️ شغّلي العرض");
  playB.onclick = runDemo;
  dc.appendChild(playB);
  rc.appendChild(dc);
  content.appendChild(rc);
  setTimeout(runDemo, 900);

  // الملاحظات الذهبية الثلاث
  const nc = el("section", "card");
  nc.style.setProperty("--accent", "var(--sky)");
  nc.appendChild(el("div", "section-title", '<span class="st-emoji">❗</span> ملاحظات مهمة'));
  const ng = el("div", "notes-grid");
  NALAHAZ.notes.forEach((n, i) => {
    const card = el("div", "note-card " + n.cls);
    card.appendChild(el("span", "note-ico", n.icon));
    const body = el("div", "");
    body.appendChild(el("div", "", n.text));
    const r = el("div", ""); r.style.marginTop = "4px";
    r.appendChild(speakBtn("l1-s1-note" + (i + 1)));
    body.appendChild(r);
    card.appendChild(body);
    ng.appendChild(card);
  });
  nc.appendChild(ng);
  content.appendChild(nc);

  // القاعدة الذهبية + الأخطاء (عبقري)
  content.appendChild(speechCard("abqari", "l1-s1-golden", NALAHAZ.golden, "var(--amber)"));
  const mc = el("section", "card");
  mc.style.setProperty("--accent", "var(--rose)");
  mc.appendChild(el("div", "section-title", '<span class="st-emoji">🐥</span> عبقري بيفكرك: ' + NALAHAZ.mistakesTitle));
  const ml = el("div", "mistakes-list");
  NALAHAZ.mistakes.forEach(m => ml.appendChild(el("div", "mistake-item", m)));
  mc.appendChild(ml);
  content.appendChild(mc);

  content.appendChild(speechCard("noha", "l1-s1-bridge", NALAHAZ.nohaBridge, "var(--orange)"));

  const doneB = el("button", "btn primary", "فهمتها! يلا نكمل 🚀");
  doneB.style.alignSelf = "center";
  doneB.onclick = () => {
    if (!AppState.completed.nalahaz) { AppState.completed.nalahaz = true; addStars(2); }
    Confetti.small(); ding(true);
    AppState.currentStation = "istaeddu"; renderNav(); renderStation("istaeddu");
    scrollTo({ top: 0, behavior: "smooth" });
  };
  content.appendChild(doneB);
}

/* ===== محطة استعدوا / هيا نتدرب / وقت المحاولة ===== */
function renderBoardStation(stationId, boardKeys, subtitle, prevId, nextId) {
  const st = STATIONS.find(s => s.id === stationId);
  content.appendChild(heroCard(st, subtitle));
  boardKeys.forEach(k => {
    const b = BOARDS[k];
    const card = el("section", "card");
    card.style.setProperty("--accent", "var(--" + st.color + ")");
    renderBoard(card, k, {});
    content.appendChild(card);
  });
  content.appendChild(navButtons(prevId, nextId));
}

/* ===== محطة طريقة الحل ===== */
function renderTariqa() {
  const st = STATIONS[2];
  content.appendChild(heroCard(st, "الحل خطوة بخطوة"));
  content.appendChild(speechCard("abqari", "l1-s3-intro", TARIQA.intro, "var(--violet)"));

  const s1 = el("section", "card");
  s1.style.setProperty("--accent", "var(--violet)");
  s1.appendChild(el("div", "section-title", '<span class="st-emoji">🪜</span> ' + TARIQA.part1Title));
  const l1 = el("div", "steps-list");
  const stepEls = [];
  TARIQA.steps1.forEach((t, i) => {
    const c = el("div", "step-card");
    c.appendChild(el("span", "step-num", i + 1));
    const body = el("div", "");
    body.appendChild(el("div", "", t));
    const r = el("div", ""); r.style.marginTop = "4px";
    r.appendChild(speakBtn("l1-s3-step" + (i + 1)));
    body.appendChild(r);
    c.appendChild(body);
    l1.appendChild(c); stepEls.push(c);
  });
  s1.appendChild(l1);
  content.appendChild(s1);

  // السبورة في وضع العرض التلقائي
  const demoCard = el("section", "card");
  demoCard.style.setProperty("--accent", "var(--violet)");
  demoCard.appendChild(el("div", "section-title", '<span class="st-emoji">🎬</span> ' + TARIQA.watch));
  const api = renderBoard(demoCard, "vehicles", { auto: true });
  content.appendChild(demoCard);

  const s2 = el("section", "card");
  s2.style.setProperty("--accent", "var(--violet)");
  s2.appendChild(el("div", "section-title", '<span class="st-emoji">🧮</span> ' + TARIQA.part2Title));
  const l2 = el("div", "steps-list");
  TARIQA.steps2.forEach((t, i) => {
    const c = el("div", "step-card");
    c.appendChild(el("span", "step-num", i + 1));
    const body = el("div", "");
    body.appendChild(el("div", "", t));
    const r = el("div", ""); r.style.marginTop = "4px";
    r.appendChild(speakBtn("l1-s3-step" + (i + 5)));
    body.appendChild(r);
    c.appendChild(body);
    l2.appendChild(c); stepEls.push(c);
  });
  s2.appendChild(l2);
  content.appendChild(s2);

  function highlight(idx) {
    stepEls.forEach((c, i) => c.classList.toggle("active-step", i === idx));
  }
  const dc = el("div", "demo-controls");
  const playB = el("button", "btn violet", "▶️ شغّلي الحل");
  dc.appendChild(playB);
  s1.appendChild(dc);
  playB.onclick = () => {
    playB.disabled = true;
    api.autoPlay(step => {
      const map = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 };
      if (map[step] != null) highlight(map[step]);
      if (step === 5) {
        playB.disabled = false;
        playB.innerHTML = "🔁 " + TARIQA.replay;
        if (!AppState.completed.tariqa) { AppState.completed.tariqa = true; addStars(2); }
        renderNav(); maybeFinishLesson();
      }
    });
    demoCard.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  content.appendChild(navButtons("istaeddu", "natadarrab"));
}

/* ===== التهيئة ===== */
function renderStation(id) {
  content.innerHTML = "";
  if (id === "nalahaz") renderNalahaz();
  else if (id === "istaeddu") renderBoardStation("istaeddu", ["vehicles"], "نكتشف مع بعض", "nalahaz", "tariqa");
  else if (id === "tariqa") renderTariqa();
  else if (id === "natadarrab") renderBoardStation("natadarrab", ["fruits"], "تدريب على الفواكه", "tariqa", "muhawala");
  else if (id === "muhawala") renderBoardStation("muhawala", ["animals", "veggies"], "تحدي الحيوانات والخضروات", "natadarrab", null);
}

/* مرسى الشخصيات */
let dockBubble = null;
document.querySelectorAll(".char-btn").forEach(b => {
  b.onclick = () => {
    const k = b.dataset.char;
    let text, clip;
    if (k === "noha") { text = "أنا نهى! 😻 هسألك أسئلة حلوة في كل محطة... جاوبي بشطارة!"; clip = null; }
    if (k === "zaki") { text = "أنا ذكي! 🐶 لو وقفتي في حاجة، دوسي على زرار «لمحة من ذكي» وهساعدك من غير ما أقولك الإجابة!"; clip = null; }
    if (k === "abqari") { text = NALAHAZ.golden; clip = "l1-s1-golden"; }
    if (dockBubble) dockBubble.remove();
    dockBubble = el("div", "speech-bubble " + k);
    dockBubble.style.cssText = "position:fixed;bottom:96px;left:50%;transform:translateX(-50%);max-width:340px;z-index:70;box-shadow:0 10px 30px rgba(0,0,0,.2)";
    dockBubble.appendChild(el("span", "who", CHARACTERS[k].name));
    dockBubble.appendChild(el("div", "", text));
    document.body.appendChild(dockBubble);
    if (clip) playClip(clip); else speakText(text);
    setTimeout(() => { if (dockBubble) { dockBubble.remove(); dockBubble = null; } }, 7000);
  };
});

document.getElementById("cert-close").onclick = () => {
  document.getElementById("certificate-overlay").hidden = true;
};

loadState();
document.getElementById("stars-count").textContent = AppState.stars;
renderNav();
renderStation(AppState.currentStation);
