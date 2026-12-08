/* ===== السبورة التفاعلية: صور + رسم بياني SVG + جدول ===== */

function buildPictoSVG(board, st) {
  const n = board.categories.length;
  const maxC = Math.max(...board.categories.map(c => c.count));
  const rows = maxC + 1, colW = n > 5 ? 66 : 76, rowH = 34, labelH = 34, padT = 14;
  const W = n * colW, H = rows * rowH + labelH + padT;
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("width", W);
  // خط الأرض
  const base = document.createElementNS(svgNS, "line");
  base.setAttribute("x1", 2); base.setAttribute("x2", W - 2);
  base.setAttribute("y1", H - labelH); base.setAttribute("y2", H - labelH);
  base.setAttribute("stroke", "#94a3b8"); base.setAttribute("stroke-width", 3);
  base.setAttribute("stroke-linecap", "round");
  svg.appendChild(base);
  const xOf = i => W - (i + 0.5) * colW; // RTL
  board.categories.forEach((c, i) => {
    const t = document.createElementNS(svgNS, "text");
    t.setAttribute("x", xOf(i));
    t.setAttribute("y", H - labelH + 22);
    t.setAttribute("text-anchor", "middle");
    t.setAttribute("class", "pg-label" + (c.id === board.missing && !st.labelDone ? " missing" : ""));
    t.textContent = (c.id === board.missing && !st.labelDone) ? "؟" : c.name;
    t.dataset.cat = c.id;
    svg.appendChild(t);
  });
  const counts = {};
  return {
    svg,
    fillLabel(catId) {
      const c = catOf(board, catId);
      const t = svg.querySelector(`text[data-cat="${catId}"]`);
      if (t && c) { t.textContent = c.name; t.classList.remove("missing"); }
    },
    addCircle(catId) {
      const i = board.categories.findIndex(c => c.id === catId);
      const c = board.categories[i];
      counts[catId] = (counts[catId] || 0);
      if (counts[catId] >= rows) return;
      const cy = H - labelH - (counts[catId] + 0.5) * rowH;
      const cir = document.createElementNS(svgNS, "circle");
      cir.setAttribute("cx", xOf(i)); cir.setAttribute("cy", cy);
      cir.setAttribute("r", 12.5);
      cir.setAttribute("fill", "#fff");
      cir.setAttribute("stroke", c.color);
      cir.setAttribute("stroke-width", 3.5);
      cir.setAttribute("class", "pg-circle");
      svg.appendChild(cir);
      counts[catId]++;
    }
  };
}

/* مكوّن السبورة الكامل لبورد واحد */
function renderBoard(container, boardKey, opts) {
  opts = opts || {};
  const board = BOARDS[boardKey];
  const st = boardState(boardKey);
  const auto = !!opts.auto;

  const wrap = el("div", "board-block");
  wrap.dataset.board = boardKey;

  /* عنوان الاكتشاف + نهى */
  const heroRow = el("div", "speech-row");
  heroRow.appendChild(el("div", "speech-avatar", CHARACTERS.noha.face));
  const bub = el("div", "speech-bubble");
  bub.appendChild(el("span", "who", CHARACTERS.noha.name + " بتسأل"));
  const qId = "l1-" + (boardKey === "vehicles" ? "s2" : boardKey === "fruits" ? "s4" : boardKey === "animals" ? "s5a" : "s5b");
  bub.appendChild(el("div", "", board.discover + " " + board.task1));
  const bubRow = el("div", "");
  bubRow.style.marginTop = "6px";
  bubRow.appendChild(speakBtn(qId + "-discover"));
  bub.appendChild(bubRow);
  heroRow.appendChild(bub);
  wrap.appendChild(heroRow);

  /* المرحلة أ: الاسم الناقص */
  const phaseA = el("div", "phase-a");
  const missCat = catOf(board, board.missing);
  phaseA.appendChild(el("div", "section-title", '<span class="st-emoji">🔍</span> الأول: اكتشفي الاسم الناقص'));
  const mq = el("div", "speech-bubble noha");
  mq.style.marginTop = "10px";
  mq.appendChild(el("span", "who", "نهى بتسأل"));
  mq.appendChild(el("div", "", board.missingQ));
  const mqRow = el("div", ""); mqRow.style.marginTop = "6px";
  mqRow.appendChild(speakBtn(qId + "-missingq"));
  mq.appendChild(mqRow);
  phaseA.appendChild(mq);
  const choicesRow = el("div", "choices-row");
  board.missingChoices.forEach(cid => {
    const c = catOf(board, cid);
    const chip = el("button", "choice-chip", `<span class="c-emoji">${c.emoji}</span> ${c.name}`);
    chip.onclick = () => {
      if (st.labelDone) return;
      if (cid === board.missing) {
        chip.classList.add("correct");
        st.labelDone = true;
        addStars(1); ding(true); Confetti.small();
        showFeedback(board, wrap, "good", "صح! 🎉 دي فعلًا «" + missCat.name + "» — " + rand(PRAISE));
        picto.fillLabel(board.missing);
        setTimeout(() => revealPhaseB(), 600);
      } else {
        chip.classList.add("wrong");
        ding(false);
        showFeedback(board, wrap, "warm", rand(WARM_WRONG), board.missingHint, qId + "-missinghint");
        setTimeout(() => chip.classList.remove("wrong"), 600);
      }
    };
    choicesRow.appendChild(chip);
  });
  phaseA.appendChild(choicesRow);
  if (!auto) wrap.appendChild(phaseA);

  /* المرحلة ب: الصور + الرسم البياني */
  const phaseB = el("div", "phase-b");
  phaseB.appendChild(el("div", "section-title", '<span class="st-emoji">⭕</span> ' + board.markQ));
  const picsBox = el("div", "pictures-box");
  const picBtns = [];
  board.rows.forEach(row => {
    const r = el("div", "pic-row");
    row.forEach((cid, idx) => {
      const b = el("button", "pic-btn", emojiOf(board, cid));
      b.dataset.cat = cid;
      b.dataset.pid = cid + "-" + idx + "-" + picBtns.length;
      picBtns.push(b);
      r.appendChild(b);
    });
    picsBox.appendChild(r);
  });
  phaseB.appendChild(picsBox);
  const counter = el("div", "counter-pill", "الدوائر ⭕: 0 من " + board.total);
  phaseB.appendChild(counter);

  const pg = el("div", "pictograph-wrap");
  pg.appendChild(el("div", "pictograph-title", board.title));
  const picto = buildPictoSVG(board, st);
  pg.appendChild(picto.svg);
  phaseB.appendChild(pg);
  if (!auto) phaseB.style.display = "none";
  wrap.appendChild(phaseB);

  /* المرحلة ج: الجدول */
  const phaseC = el("div", "phase-c");
  phaseC.appendChild(el("div", "section-title", '<span class="st-emoji">🧮</span> ' + board.task2));
  const tq = el("p", "", board.tableQ);
  tq.style.cssText = "margin-top:6px;font-weight:700;line-height:1.9";
  phaseC.appendChild(tq);
  const tw = el("div", "table-wrap");
  const table = el("table", "data-table");
  const thead = el("thead"), hr = el("tr");
  hr.appendChild(el("th", "row-label", board.title.replace("أعداد ", "") === board.title ? "النوع" : "النوع"));
  const rowHeadLabel = boardKey === "vehicles" ? "المركبة" : boardKey === "fruits" ? "الفاكهة" : boardKey === "animals" ? "الحيوان" : "الخضار";
  hr.firstChild.textContent = rowHeadLabel;
  board.categories.forEach(c => {
    const th = el("th", "", `<span class="th-emoji">${c.emoji}</span>${c.name}`);
    hr.appendChild(th);
  });
  thead.appendChild(hr); table.appendChild(thead);
  const tbody = el("tbody"), tr = el("tr");
  tr.appendChild(el("td", "row-label", "العدد"));
  const cellBtns = {};
  board.categories.forEach(c => {
    const td = el("td");
    const b = el("button", "cell-answer", '<span class="placeholder">؟</span>');
    b.onclick = () => {
      if (st.table[c.id] != null) return;
      Keypad.open("عدد " + c.name + " " + c.emoji, d => {
        if (d === c.count) {
          st.table[c.id] = d;
          b.textContent = d; b.classList.add("ok");
          addStars(1); ding(true); Confetti.small();
          showFeedback(board, wrap, "good", rand(PRAISE));
          if (Object.keys(st.table).length === board.categories.length) finishTable();
        } else {
          b.classList.add("err");
          ding(false);
          showFeedback(board, wrap, "warm", rand(WARM_WRONG), board.columnHint, "l1-hint-column");
          setTimeout(() => b.classList.remove("err"), 500);
        }
      });
    };
    cellBtns[c.id] = b;
    td.appendChild(b); tr.appendChild(td);
  });
  tbody.appendChild(tr); table.appendChild(tbody);
  tw.appendChild(table); phaseC.appendChild(tw);
  if (!auto) phaseC.style.display = "none";
  wrap.appendChild(phaseC);

  /* منطقة التغذية الراجعة + اللمحة */
  const fb = el("div", "feedback");
  wrap.appendChild(fb);
  const hintB = el("div", "hint-bubble");
  wrap.appendChild(hintB);

  container.appendChild(wrap);

  /* وظائف داخلية */
  function showFeedback(b, root, kind, msg, hint, hintClip) {
    fb.className = "feedback show " + kind;
    fb.innerHTML = "";
    fb.appendChild(el("span", "fb-emoji", kind === "good" ? "🌟" : "🤗"));
    const body = el("div", "");
    body.appendChild(el("div", "", msg));
    if (hint) {
      const hb = el("button", "hint-btn", "💡 لمحة من ذكي");
      hb.onclick = () => {
        hintB.className = "hint-bubble show";
        hintB.innerHTML = "";
        hintB.appendChild(el("span", "who", "ذكي 🐶"));
        hintB.appendChild(el("div", "", hint));
        const hr2 = el("div", ""); hr2.style.marginTop = "4px";
        hr2.appendChild(speakBtn(hintClip || null, hint));
        hintB.appendChild(hr2);
        hintB.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      body.appendChild(hb);
    }
    fb.appendChild(body);
    fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function hideFeedback() { fb.className = "feedback"; hintB.className = "hint-bubble"; }

  let markedCount = 0;
  function markPicture(btn, silent) {
    if (btn.classList.contains("marked")) {
      if (!silent && !auto) {
        btn.classList.remove("wiggle"); void btn.offsetWidth; btn.classList.add("wiggle");
        showFeedback(board, wrap, "warm", "دي اتعلّم عليها خلاص يا قمر! ✔ عشان كده منعدّهاش مرتين — دي القاعدة الذهبية! 😉");
      }
      return false;
    }
    btn.classList.add("marked");
    picto.addCircle(btn.dataset.cat);
    markedCount++;
    counter.textContent = "الدوائر ⭕: " + markedCount + " من " + board.total;
    return true;
  }
  picBtns.forEach(b => b.onclick = () => {
    if (auto || !st.labelDone) return;
    hideFeedback();
    if (markPicture(b)) {
      ding(true);
      if (markedCount === board.total) {
        addStars(2); Confetti.small();
        showFeedback(board, wrap, "good", "ممتازة! 🎉 علّمتي على كل الصور والدوائر كملت! يلا ننقل الأعداد للجدول تحت 👇");
        setTimeout(revealPhaseC, 700);
      }
    }
  });

  function revealPhaseB() { phaseB.style.display = ""; phaseB.scrollIntoView({ behavior: "smooth", block: "start" }); }
  function revealPhaseC() { phaseC.style.display = ""; phaseC.scrollIntoView({ behavior: "smooth", block: "start" }); }

  function finishTable() {
    const vs = el("div", "verify-strip", board.verify);
    phaseC.appendChild(vs);
    addStars(3); Confetti.big(); ding(true);
    showFeedback(board, wrap, "good", board.done);
    st.done = true;
    checkStationDone(board.station);
    vs.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* وضع العرض التلقائي (طريقة الحل) */
  let autoTimer = null;
  function autoPlay(onStep) {
    let i = 0;
    const order = picBtns.slice();
    clearInterval(autoTimer);
    // تصفير
    order.forEach(b => b.classList.remove("marked"));
    markedCount = 0; counter.textContent = "الدوائر ⭕: 0 من " + board.total;
    picto.svg.querySelectorAll("circle").forEach(c => c.remove());
    Object.keys(st.table).forEach(k => delete st.table[k]);
    board.categories.forEach(c => { cellBtns[c.id].textContent = ""; cellBtns[c.id].innerHTML = '<span class="placeholder">؟</span>'; cellBtns[c.id].className = "cell-answer"; });
    const oldVerify = phaseC.querySelector(".verify-strip"); if (oldVerify) oldVerify.remove();
    picto.fillLabel(board.missing);
    if (onStep) onStep(0);
    autoTimer = setInterval(() => {
      if (i < order.length) {
        markPicture(order[i], true);
        if (onStep && i === 0) onStep(1);
        if (onStep && i === order.length - 1) onStep(2);
        i++;
      } else {
        clearInterval(autoTimer);
        if (onStep) onStep(3);
        // ملء الجدول
        let j = 0;
        autoTimer = setInterval(() => {
          if (j < board.categories.length) {
            const c = board.categories[j];
            cellBtns[c.id].textContent = c.count;
            cellBtns[c.id].classList.add("ok");
            if (onStep) onStep(4);
            j++;
          } else {
            clearInterval(autoTimer);
            const vs = el("div", "verify-strip", board.verify);
            phaseC.appendChild(vs);
            if (onStep) onStep(5);
            Confetti.small();
          }
        }, 420);
      }
    }, 160);
  }

  /* استرجاع الحالة عند إعادة العرض */
  if (!auto) {
    if (st.labelDone) { picto.fillLabel(board.missing); phaseB.style.display = ""; }
    picBtns.forEach(b => { if (b.classList.contains("x")) return; });
  }

  return { autoPlay, wrap, showFeedback: (k, m, h, c) => showFeedback(board, wrap, k, m, h, c) };
}

/* إنه تمت محطة؟ */
function checkStationDone(stationId) {
  const need = Object.values(BOARDS).filter(b => b.station === stationId);
  if (need.every(b => boardState(b.key).done)) {
    if (!AppState.completed[stationId]) {
      AppState.completed[stationId] = true;
      saveState();
    }
    renderNav();
    maybeFinishLesson();
  }
}
function maybeFinishLesson() {
  const all = STATIONS.every(s => AppState.completed[s.id]);
  if (all && !AppState._certShown) {
    AppState._certShown = true;
    setTimeout(showCertificate, 900);
  }
}
