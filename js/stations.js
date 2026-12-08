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

/* ===== محطة نلاحظ: قصة شنطة اللعب المكركبة ===== */
function renderNalahaz() {
  const st = STATIONS[0];
  content.appendChild(heroCard(st, "قصة شنطة اللعب"));

  const stage = el("section", "card story-stage");
  stage.style.setProperty("--accent", "var(--orange)");
  content.appendChild(stage);

  /* المشهد */
  const scene = el("div", "story-scene");
  const toysBox = el("div", "story-toys");
  const toyDefs = [
    { kind: "car", e: "🚗" }, { kind: "plane", e: "✈️" }, { kind: "car", e: "🚗" },
    { kind: "plane", e: "✈️" }, { kind: "car", e: "🚗" }
  ];
  const toys = toyDefs.map(t => {
    const b = el("button", "story-toy", t.e);
    b.dataset.kind = t.kind;
    toysBox.appendChild(b);
    return b;
  });
  scene.appendChild(toysBox);
  const bigMsg = el("div", "story-big", "");
  bigMsg.style.display = "none";
  scene.appendChild(bigMsg);

  const towersWrap = el("div", "story-towers");
  towersWrap.style.display = "none";
  const towers = el("div", "story-towers-row");
  const towerDefs = [
    { kind: "car", e: "🚗", name: "السيارات", max: 3 },
    { kind: "plane", e: "✈️", name: "الطيارات", max: 2 }
  ];
  const towerSq = {}, towerBtns = {};
  towerDefs.forEach(td => {
    const t = el("button", "story-tower");
    const sqc = el("div", "tower-sqs");
    towerSq[td.kind] = [];
    for (let i = 0; i < td.max; i++) { const s = el("div", "tower-sq"); sqc.appendChild(s); towerSq[td.kind].push(s); }
    t.appendChild(sqc);
    t.appendChild(el("div", "tower-label", td.e + " " + td.name));
    towers.appendChild(t);
    towerBtns[td.kind] = t;
  });
  towersWrap.appendChild(towers);
  const termGraph = el("div", "story-term", "البرجين دول اسمهم «رسم بياني» 📊");
  termGraph.style.display = "none";
  towersWrap.appendChild(termGraph);
  scene.appendChild(towersWrap);

  const tableBox = el("div", "story-table");
  tableBox.style.display = "none";
  tableBox.innerHTML = '<div class="story-term">ورقة الأعداد دي اسمها «جدول» 🧮</div>' +
    '<table class="data-table"><thead><tr><th>النوع</th><th>🚗 سيارة</th><th>✈️ طائرة</th></tr></thead>' +
    '<tbody><tr><td class="row-label">العدد</td><td class="story-num">3</td><td class="story-num">2</td></tr></tbody></table>';
  scene.appendChild(tableBox);
  stage.appendChild(scene);

  /* فقاعة الكلام */
  const bubRow = el("div", "speech-row");
  const avatar = el("div", "speech-avatar", "🐱");
  const bub = el("div", "speech-bubble noha");
  const who = el("span", "who", "");
  const say = el("div", "story-say", "");
  const spkRow = el("div", ""); spkRow.style.marginTop = "6px";
  const spk = el("button", "speak-btn", "🔊");
  spkRow.appendChild(spk);
  bub.appendChild(who); bub.appendChild(say); bub.appendChild(spkRow);
  bubRow.appendChild(avatar); bubRow.appendChild(bub);
  stage.appendChild(bubRow);

  const dots = el("div", "story-dots");
  STORY.forEach(() => dots.appendChild(el("span", "dot")));
  stage.appendChild(dots);
  const nextB = el("button", "btn primary story-next", "التالي ⬅");
  stage.appendChild(nextB);

  let idx = 0;
  const bubSay = t => { say.textContent = t; };
  function updateDots() {
    if (window.innerWidth <= 700) setTimeout(() => { const hd = document.querySelector('.app-header'); const y = stage.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight : 0) - 8; window.scrollTo({ top: y, behavior: 'smooth' }); }, 60);
    [...dots.children].forEach((d, i) => {
      d.className = "dot" + (i < idx ? " done" : i === idx ? " on" : "");
    });
  }
  function applyScene(s) {
    bigMsg.style.display = "none"; termGraph.style.display = "none"; tableBox.style.display = "none";
    if (s === "counted") { bigMsg.textContent = "🚗🚗🚗 = 3 سيارات!"; bigMsg.style.display = ""; }
    if (s === "towers" || s === "term-graph" || s === "term-table") towersWrap.style.display = "";
    if (s === "term-graph") termGraph.style.display = "";
    if (s === "term-table") tableBox.style.display = "";
  }

  function next() {
    if (idx < STORY.length - 1) { idx++; showStep(); }
  }
  function finishStory() {
    if (!AppState.completed.nalahaz) { AppState.completed.nalahaz = true; addStars(2); }
    Confetti.small(); ding(true);
    AppState.currentStation = "istaeddu"; renderNav(); renderStation("istaeddu");
    scrollTo({ top: 0, behavior: "smooth" });
  }
  nextB.onclick = () => { if (STORY[idx].kind === "bridge") finishStory(); else next(); };

  function showStep() {
    const step = STORY[idx];
    updateDots();
    const ch = CHARACTERS[step.char];
    avatar.textContent = ch.face;
    bub.className = "speech-bubble " + step.char;
    who.textContent = ch.name + " " + ch.role;
    say.textContent = step.say;
    spk.onclick = () => playClip(step.clip);
    nextB.style.display = "none";
    toys.forEach(t => { t.onclick = null; });
    towerBtns.car.onclick = null; towerBtns.plane.onclick = null;
    towerBtns.car.className = "story-tower"; towerBtns.plane.className = "story-tower";

    switch (step.kind) {
      case "intro":
        nextB.textContent = step.btn;
        nextB.style.display = "";
        break;
      case "collect": {
        let got = 0;
        const cars = toys.filter(t => t.dataset.kind === "car");
        cars.forEach(t => t.onclick = () => {
          if (t.classList.contains("gathered")) return;
          t.classList.add("gathered"); ding(true); got++;
          if (got === cars.length) setTimeout(next, 700);
        });
        break; }
      case "count": {
        let n = 0;
        const cars = toys.filter(t => t.dataset.kind === "car");
        cars.forEach(t => t.classList.remove("gathered"));
        cars.forEach(t => t.onclick = () => {
          if (t.classList.contains("marked")) return;
          t.classList.add("marked");
          const num = el("span", "toy-num", ++n);
          t.appendChild(num);
          ding(true);
          if (n === cars.length) setTimeout(next, 750);
        });
        break; }
      case "mark-planes": {
        towersWrap.style.display = "";
        towerSq.car.forEach(s => s.classList.add("filled"));
        let n = 0;
        const planes = toys.filter(t => t.dataset.kind === "plane");
        planes.forEach(t => t.onclick = () => {
          if (t.classList.contains("marked")) return;
          t.classList.add("marked");
          towerSq.plane[n].classList.add("filled", "plane");
          n++; ding(true);
          if (n === planes.length) setTimeout(next, 750);
        });
        break; }
      case "tell":
        applyScene(step.scene);
        nextB.textContent = "التالي ⬅";
        nextB.style.display = "";
        break;
      case "tallerq": {
        applyScene("towers");
        towerBtns.car.classList.add("ask"); towerBtns.plane.classList.add("ask");
        const answer = k => {
          if (k === "car") {
            towerBtns.car.classList.add("win");
            towerBtns.car.classList.remove("ask"); towerBtns.plane.classList.remove("ask");
            bubSay(step.good);
            spk.onclick = () => playClip(step.goodClip);
            playClip(step.goodClip);
            Confetti.small(); ding(true); addStars(1);
            nextB.textContent = "التالي ⬅";
            nextB.style.display = "";
            towerBtns.car.onclick = towerBtns.plane.onclick = null;
          } else {
            towerBtns.plane.classList.add("shake");
            setTimeout(() => towerBtns.plane.classList.remove("shake"), 450);
            ding(false);
          }
        };
        towerBtns.car.onclick = () => answer("car");
        towerBtns.plane.onclick = () => answer("plane");
        break; }
      case "rule":
        applyScene("term-table");
        nextB.textContent = "فهمتها! ⭐";
        nextB.style.display = "";
        break;
      case "bridge":
        applyScene("term-table");
        nextB.textContent = step.btn;
        nextB.style.display = "";
        break;
    }
    playClip(step.clip);
  }
  showStep();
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
    if (k === "abqari") { text = STORY.find(s => s.id === "s1j").say; clip = "l1-s1j"; }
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
