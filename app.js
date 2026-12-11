/* Treino em Casa - app local, sem servidor */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const EX = window.EXER || [];
  const TREINOS = window.TREINOS || [];
  const GRUPOS = window.GRUPOS || [];
  const byId = new Map(EX.map(e => [e.id, e]));
  const GNOME = new Map(GRUPOS);
  const LS_HIST = "tfc_hist_v1";
  const LS_PART = "tfc_part_v1";
  const LS_MODO = "tfc_modo_v1";
  let modo = localStorage.getItem(LS_MODO) === "mulher" ? "mulher" : "todos";

  const MUSC = {
    abdominals: "abdômen", biceps: "bíceps", calves: "panturrilha", chest: "peito",
    forearms: "antebraço", glutes: "glúteos", hamstrings: "posterior de coxa", lats: "dorsais",
    "lower back": "lombar", "middle back": "meio das costas", quadriceps: "quadríceps",
    shoulders: "ombros", traps: "trapézio", triceps: "tríceps", adductors: "adutores",
    abductors: "abdutores"
  };
  const musc = m => MUSC[m] || m;

  // ---------- util ----------
  const ELA_IMG = new Set(window.ELA_IMG || []);
  const img = (e, i) => (modo === "mulher" && ELA_IMG.has(e.id)) ? `img/ela/${e.id}/${i}.jpg` : `img/${e.id}/${i}.jpg`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const mmss = s => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;
  const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const hojeBR = () => new Date().toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "short" });

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("on"), 2200);
  }
  function beep(freq = 880, dur = 0.16, vol = 0.05) {
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      beep.ctx = beep.ctx || new C();
      const c = beep.ctx, o = c.createOscillator(), g = c.createGain();
      o.type = "sine"; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
      o.connect(g).connect(c.destination);
      o.start(); o.stop(c.currentTime + dur);
    } catch (_) {}
  }
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {} };

  // ---------- storage ----------
  const getHist = () => { try { return JSON.parse(localStorage.getItem(LS_HIST) || "[]"); } catch { return []; } };
  const setHist = h => localStorage.setItem(LS_HIST, JSON.stringify(h));
  const getPart = () => { try { return JSON.parse(localStorage.getItem(LS_PART) || "null"); } catch { return null; } };
  const setPart = p => p ? localStorage.setItem(LS_PART, JSON.stringify(p)) : localStorage.removeItem(LS_PART);

  function streak() {
    const days = new Set(getHist().map(h => h.d));
    const d = new Date();
    let n = 0;
    if (!days.has(hoje())) d.setDate(d.getDate() - 1);
    while (days.has(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`)) {
      n++; d.setDate(d.getDate() - 1);
    }
    return n;
  }

  function estimate(w) {
    let s = 0;
    w.itens.forEach(i => {
      const work = i.reps && typeof i.reps === "object" ? i.reps.sec : 40;
      s += i.sets * (work + (w.descanso || 45));
    });
    return Math.max(5, Math.round(s / 60));
  }
  const repsLabel = r => (r && typeof r === "object" ? `${r.sec}s` : `${r} reps`);
  const exReps = it => (it.reps && typeof it.reps === "object" ? `${it.reps.sec}s` : `${it.reps} rep`);

  // ---------- home ----------
  const porModo = () => TREINOS.filter(t => (modo === "mulher" ? t.publico === "mulher" : t.publico !== "mulher"));

  function suggest(hist) {
    const lista = porModo();
    if (!lista.length) return TREINOS[0];
    const last = hist.length ? hist[hist.length - 1].id : null;
    const i = lista.findIndex(t => t.id === last);
    return i >= 0 ? lista[(i + 1) % lista.length] : lista[0];
  }

  function renderHome() {
    const hist = getHist();
    const part = getPart();
    const st = streak();
    $("#streakPill").textContent = `🔥 ${st}`;
    $("#totalEx").textContent = `${EX.length} exercícios`;
    const w = suggest(hist);
    const lista = porModo();
    const hero = $("#hero");
    hero.style.setProperty("--hero-img", `url('${img(byId.get(w.itens[0].id), 1)}')`);
    hero.classList.toggle("hero-ela", modo === "mulher");
    hero.innerHTML = `
      <div class="hero-inner">
        ${modo === "mulher" ? `<div class="hero-avatar"><img src="img/avatar-ela.jpg" alt=""></div>` : ""}
        <span class="kicker">${part ? "Em andamento" : modo === "mulher" ? "Para elas" : "Treino de hoje"}</span>
        <h1>${part ? "Continue de onde parou" : `Hoje é dia de <b>${esc(w.nome)}</b>`}</h1>
        <p>${part ? `Você parou em <b>${esc(byId.get(TREINOS.find(t => t.id === part.wid)?.itens[part.idx]?.id)?.nome || "um exercício")}</b>.` : esc(w.desc)}</p>
        <div class="hero-meta">
          <span>⏱ ~${estimate(w)} min</span>
          <span>${w.itens.length} exercícios</span>
          <span>${esc(w.foco)}</span>
        </div>
        <div class="hero-actions">
          ${part
            ? `<button class="btn primary" data-continue="1">Continuar treino</button>
               <button class="btn ghost" data-start="${w.id}">Começar outro</button>`
            : `<button class="btn primary" data-start="${w.id}">Começar treino</button>
               <button class="btn ghost" data-open="${w.id}">Ver exercícios</button>`}
        </div>
      </div>`;

    const list = $("#listaTreinos");
    $("#tituloTreinos").textContent = modo === "mulher" ? "Treinos para elas" : "Treinos prontos";
    $$("#modo .modo-btn").forEach(b => {
      const on = b.dataset.modo === modo;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    list.innerHTML = lista.map(t => `
      <article class="wcard card" data-open="${t.id}">
        <div class="wcard-top">
          <div>
            <div class="foco">${esc(t.foco)}</div>
            <h3>${esc(t.nome)}</h3>
          </div>
          <div class="arrow">→</div>
        </div>
        <p class="desc">${esc(t.desc)}</p>
        <div class="meta">
          <span class="chip-mini">⏱ ~${estimate(t)} min</span>
          <span class="chip-mini">${t.itens.length} movimentos</span>
          <span class="chip-mini">${esc(t.nivel)}</span>
        </div>
      </article>`).join("");

    $("#grupos").innerHTML = GRUPOS.map(([g, nome]) => {
      const first = (modo === "mulher" && EX.find(e => e.grupo === g && ELA_IMG.has(e.id)))
        || EX.find(e => e.grupo === g);
      const n = EX.filter(e => e.grupo === g).length;
      return `<button class="gcard" data-grupo="${g}">
        <img src="${img(first, 1)}" alt="" loading="lazy">
        <span class="gshade"></span>
        <b>${esc(nome)}</b><small>${n}</small>
      </button>`;
    }).join("");
  }

  // ---------- library ----------
  function renderChips() {
    const items = [["todos", "Todos"], ...GRUPOS];
    $("#chips").innerHTML = items.map(([g, n]) =>
      `<button class="chip ${state.filtro === g ? "on" : ""}" data-filtro="${g}">${esc(n)}</button>`).join("");
  }

  function filtered() {
    const q = state.busca.trim().toLowerCase();
    return EX.filter(e => {
      if (state.filtro !== "todos" && e.grupo !== state.filtro) return false;
      if (!q) return true;
      const hay = [e.nome, GNOME.get(e.grupo) || "", e.equip, ...e.musculos.map(musc)].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }

  function renderLib() {
    renderChips();
    const list = filtered();
    $("#listaEx").innerHTML = list.map(e => `
      <article class="excard" data-ex="${e.id}">
        <div class="thumb pose"><img src="${img(e, 0)}" alt=""><img src="${img(e, 1)}" alt=""></div>
        <div class="body">
          <b>${esc(e.nome)}</b>
          <small>${esc(GNOME.get(e.grupo))} · ${esc(e.equip)}</small>
        </div>
      </article>`).join("");
    $("#libCount").textContent = `${list.length} de ${EX.length} exercícios`;
  }

  // ---------- progress ----------
  function renderProgress() {
    const hist = getHist();
    const totalMin = hist.reduce((a, h) => a + (h.min || 0), 0);
    $("#stats").innerHTML = `
      <div class="stat"><b>${hist.length}</b><small>treinos feitos</small></div>
      <div class="stat"><b>${totalMin}</b><small>minutos totais</small></div>
      <div class="stat"><b>${streak()}</b><small>dias seguidos</small></div>`;

    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      const mins = hist.filter(h => h.d === key).reduce((a, h) => a + (h.min || 0), 0);
      days.push({ key, lbl: d.toLocaleDateString("pt-BR", { weekday: "narrow" }), mins });
    }
    const max = Math.max(30, ...days.map(d => d.mins));
    $("#chart").innerHTML = days.map(d => `
      <div class="col">
        <div class="bar ${d.mins ? "" : "zero"}" style="height:${Math.max(3, Math.round(d.mins / max * 100))}%">
          ${d.mins ? `<span>${d.mins}</span>` : ""}
        </div>
        <div class="lbl">${esc(d.lbl)}</div>
      </div>`).join("");

    const box = $("#historico");
    if (!hist.length) {
      box.innerHTML = `<div class="empty">Nenhum treino ainda. Bora fazer o primeiro?</div>`;
    } else {
      box.innerHTML = hist.slice().reverse().slice(0, 30).map(h => {
        const d = new Date(h.d + "T12:00:00");
        const when = d.toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "short" });
        return `<div class="hrow"><div class="hi">💪</div>
          <div><b>${esc(h.nome)}</b><small>${esc(when)} · ${h.ex || 0} séries</small></div>
          <div class="hm">${h.min} min</div></div>`;
      }).join("");
    }
  }

  // ---------- sheet ----------
  function openSheet(html) {
    $("#sheetBody").innerHTML = html;
    $("#sheet").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeSheet() {
    $("#sheet").hidden = true;
    document.body.style.overflow = "";
  }

  function openExercise(id) {
    const e = byId.get(id);
    if (!e) return;
    openSheet(`
      <h2>${esc(e.nome)}</h2>
      <p class="sub">${esc(GNOME.get(e.grupo))} · ${esc(e.equip)} · ${esc(e.nivel)}</p>
      <div class="big-img pose">
        <img src="${img(e, 0)}" alt="${esc(e.nome)}"><img src="${img(e, 1)}" alt="">
      </div>
      <p class="p-dica" style="margin:0 0 12px;text-align:left">${esc(e.dica)}</p>
      <div class="meta-row">
        ${e.musculos.map(m => `<span class="chip-mini">${esc(musc(m))}</span>`).join("")}
      </div>
      <ol class="steps">${e.passos.map(p => `<li>${esc(p)}</li>`).join("")}</ol>
      <button class="btn primary big" data-solo="${e.id}">Treinar só este exercício</button>
      <button class="btn ghost big" data-close-sheet="1">Fechar</button>
    `);
  }

  function openWorkout(id) {
    const w = TREINOS.find(t => t.id === id);
    if (!w) return;
    openSheet(`
      <h2>${esc(w.nome)}</h2>
      <p class="sub">${esc(w.foco)} · ~${estimate(w)} min · ${esc(w.nivel)}</p>
      <div class="list">
        ${w.itens.map((it, i) => {
          const e = byId.get(it.id);
          return `<div class="lrow" data-ex="${it.id}">
            <span class="n">${i + 1}</span>
            <span>${esc(e.nome)}</span>
            <span class="x">${it.sets} × ${exReps(it)}</span>
          </div>`;
        }).join("")}
      </div>
      <button class="btn primary big" data-start="${w.id}">Começar treino</button>
      <button class="btn ghost big" data-close-sheet="1">Agora não</button>
    `);
  }

  // ---------- player ----------
  let P = null;
  let workI = null, restI = null, clockI = null;

  function savePart() {
    if (!P || P.wid === "solo") return;
    const feitos = P.feitos.map(s => Array.from(s));
    const any = feitos.some(s => s.length);
    setPart(any ? { wid: P.wid, idx: P.idx, feitos, startedAt: P.startedAt } : null);
  }

  function startWorkout(id, soloId) {
    let w, wid;
    if (soloId) {
      const e = byId.get(soloId);
      w = { id: "solo", nome: e.nome, foco: GNOME.get(e.grupo), descanso: 45,
        itens: [{ id: e.id, sets: 3, reps: e.grupo === "cardio" ? { sec: 40 } : 10 }] };
      wid = "solo";
    } else {
      w = TREINOS.find(t => t.id === id);
      wid = id;
    }
    if (!w) return;
    closeSheet();
    P = {
      w, wid, idx: 0, startedAt: Date.now(),
      feitos: w.itens.map(() => new Set()),
      workEndAt: null, workLeft: null,
      restEndAt: null
    };
    const part = getPart();
    if (part && part.wid === wid && part.feitos) {
      P.feitos = part.feitos.map(a => new Set(a));
      P.idx = Math.min(part.idx || 0, w.itens.length - 1);
      P.startedAt = part.startedAt || Date.now();
    }
    $("#player").hidden = false;
    document.body.style.overflow = "hidden";
    renderPlayer();
    clockI = setInterval(updateClock, 1000);
    updateClock();
  }

  function closePlayer() {
    stopWork();
    stopRest();
    clearInterval(clockI); clockI = null;
    savePart();
    $("#player").hidden = true;
    document.body.style.overflow = "";
    P = null;
    renderHome();
  }

  function updateClock() {
    if (!P) return;
    $("#pClock").textContent = mmss((Date.now() - P.startedAt) / 1000);
  }

  function totalSets() { return P.w.itens.reduce((a, i) => a + i.sets, 0); }
  function doneSets() { return P.feitos.reduce((a, s) => a + s.size, 0); }

  function currentItem() { return P.w.itens[P.idx]; }
  function isTimed(it) { return it.reps && typeof it.reps === "object"; }

  function renderPlayer() {
    if (!P) return;
    const it = currentItem();
    const e = byId.get(it.id);
    const w = P.w;
    const feitos = P.feitos[P.idx];
    const nextSet = Math.min(feitos.size + 1, it.sets);

    $("#pNome").textContent = w.nome;
    $("#pSub").textContent = `Exercício ${P.idx + 1} de ${w.itens.length}`;
    $("#pBar").style.width = `${Math.round(doneSets() / totalSets() * 100)}%`;
    $("#pImg0").src = img(e, 0);
    $("#pImg1").src = img(e, 1);
    $("#pImg0").alt = e.nome;
    $("#pCount").textContent = `${P.idx + 1} / ${w.itens.length}`;
    $("#pBadge").textContent = e.equip === "corpo" ? "sem equipamento" : e.equip;
    $("#pChips").innerHTML = `<span class="chip-mini">${esc(GNOME.get(e.grupo))}</span><span class="chip-mini">${esc(repTarget(it))}</span>`;
    $("#pEx").textContent = e.nome;
    $("#pDica").textContent = e.dica;
    $("#pAlvo").textContent = "Foco: " + e.musculos.map(musc).join(", ");
    $("#pSetLabel").textContent = isTimed(it)
      ? `Rodada ${Math.min(feitos.size + 1, it.sets)} de ${it.sets}`
      : `Série ${nextSet} de ${it.sets}`;
    $("#pPills").innerHTML = Array.from({ length: it.sets }, (_, i) => {
      const done = feitos.has(i);
      const now = !done && i === feitos.size;
      return `<button class="spill ${done ? "done" : ""} ${now ? "now" : ""}" data-set="${i}">${done ? "✓" : i + 1}</button>`;
    }).join("");
    $("#pPassos").innerHTML = e.passos.map(p => `<li>${esc(p)}</li>`).join("");

    const btn = $("#pAcao");
    btn.hidden = false;
    btn.textContent = actionLabel(it, feitos);
    btn.classList.toggle("primary", true);
    btn.classList.toggle("ghost", false);
    $("#pNext").textContent = P.idx === w.itens.length - 1 ? "Finalizar ✓" : "Próximo →";
    $("#pPrev").disabled = P.idx === 0;
    $("#pPrev").style.opacity = P.idx === 0 ? ".4" : "1";
    $("#pTipLine").textContent = w.descanso ? `Descanso de ${w.descanso}s entre as séries.` : "";
    updateWorkButton();
  }

  function repTarget(it) {
    if (isTimed(it)) return `${it.sets} × ${it.reps.sec}s`;
    return `${it.sets} × ${it.reps} reps`;
  }

  function actionLabel(it, feitos) {
    if (P.workEndAt) return `Pausar · ${P.workLeft}s`;
    if (feitos.size >= it.sets) return P.idx === P.w.itens.length - 1 ? "Ver resumo" : "Ir para o próximo →";
    if (isTimed(it)) return `Iniciar ${it.reps.sec}s`;
    return `Concluir série ${feitos.size + 1}`;
  }

  function updateWorkButton() {
    if (!P) return;
    const it = currentItem(), feitos = P.feitos[P.idx];
    const btn = $("#pAcao");
    btn.textContent = actionLabel(it, feitos);
  }

  function stopWork() {
    clearInterval(workI); workI = null;
    if (P) { P.workEndAt = null; P.workLeft = null; }
  }

  function startWork() {
    const it = currentItem();
    const sec = it.reps.sec;
    P.workLeft = sec;
    P.workEndAt = Date.now() + sec * 1000;
    beep(660, .1);
    workI = setInterval(() => {
      if (!P) return;
      const left = Math.max(0, Math.ceil((P.workEndAt - Date.now()) / 1000));
      P.workLeft = left;
      if (left <= 0) {
        stopWork();
        beep(900, .18); buzz(80);
        finishSet(true);
      } else updateWorkButton();
    }, 200);
    updateWorkButton();
  }

  function finishSet(auto) {
    const it = currentItem(), feitos = P.feitos[P.idx];
    if (feitos.size >= it.sets) return;
    feitos.add(feitos.size);
    if (!auto) { beep(880, .12); buzz(40); }
    savePart();
    renderPlayer();
    if (feitos.size >= it.sets && P.idx === P.w.itens.length - 1) {
      setTimeout(() => { if (P) openResumo(); }, 450);
      return;
    }
    startRest(feitos.size >= it.sets);
  }

  function startRest(fimDoExercicio) {
    const sec = P.w.descanso || 45;
    P.restEndAt = Date.now() + sec * 1000;
    $("#rest").hidden = false;
    $("#restHint").textContent = fimDoExercicio
      ? "Exercício concluído. Respire e vá para o próximo."
      : "Respire fundo. Próxima série já já.";
    renderRest(sec);
    clearInterval(restI);
    restI = setInterval(() => {
      const left = Math.ceil((P.restEndAt - Date.now()) / 1000);
      if (left <= 0) { endRest(true); }
      else renderRest(left);
    }, 250);
  }

  function renderRest(left) {
    $("#restNum").textContent = Math.max(0, left);
    const total = P.w.descanso || 45;
    const pct = Math.max(0, Math.min(1, left / total));
    const ring = $("#restRing");
    ring.style.background = `conic-gradient(var(--accent) ${pct * 360}deg, rgba(255,255,255,.10) 0)`;
  }

  function stopRest() {
    clearInterval(restI); restI = null;
    if (P) P.restEndAt = null;
    const el = $("#rest");
    if (el) el.hidden = true;
  }

  function endRest(auto) {
    stopRest();
    if (!auto) return;
    beep(760, .1);
    renderPlayer();
  }

  function nextExercise() {
    stopWork(); stopRest();
    if (P.idx < P.w.itens.length - 1) {
      P.idx++;
      savePart();
      renderPlayer();
      $(".p-body").scrollTop = 0;
    } else {
      openResumo();
    }
  }

  function prevExercise() {
    stopWork(); stopRest();
    if (P.idx > 0) { P.idx--; savePart(); renderPlayer(); $(".p-body").scrollTop = 0; }
  }

  // ---------- summary ----------
  let pending = null;
  function openResumo() {
    if (!P) return;
    stopWork(); stopRest();
    const feitos = P.feitos.reduce((a, s) => a + s.size, 0);
    const min = Math.max(1, Math.round((Date.now() - P.startedAt) / 60000));
    pending = { d: hoje(), id: P.wid, nome: P.w.nome, min, ex: feitos };
    $("#resumoTitulo").textContent = "Treino concluído";
    $("#resumoSub").textContent = `${P.w.nome} · ${hojeBR()}`;
    $("#resumoStats").innerHTML = `
      <div class="stat"><b>${min}</b><small>minutos</small></div>
      <div class="stat"><b>${feitos}</b><small>séries</small></div>
      <div class="stat"><b>${P.w.itens.length}</b><small>exercícios</small></div>`;
    $("#resumo").hidden = false;
    beep(660, .12); setTimeout(() => beep(880, .12), 150); setTimeout(() => beep(1100, .18), 300);
    buzz([60, 60, 120]);
  }

  function saveResumo() {
    if (!pending) return;
    const h = getHist();
    h.push(pending);
    setHist(h);
    setPart(null);
    pending = null;
    $("#resumo").hidden = true;
    $("#player").hidden = true;
    document.body.style.overflow = "";
    stopWork(); stopRest(); clearInterval(clockI); clockI = null;
    P = null;
    renderHome(); renderProgress();
    toast("Treino salvo. Bom trabalho!");
  }

  function discardResumo() {
    pending = null;
    $("#resumo").hidden = true;
    setPart(null);
    closePlayer();
  }

  // ---------- events ----------
  const state = { tab: "treinos", filtro: "todos", busca: "" };

  function setModo(m) {
    const novo = m === "mulher" ? "mulher" : "todos";
    if (novo === modo) return;
    modo = novo;
    localStorage.setItem(LS_MODO, modo);
    renderHome();
    toast(modo === "mulher" ? "Treinos para elas" : "Treinos para todos");
  }

  function setTab(t) {
    state.tab = t;
    $$(".tab").forEach(b => b.classList.toggle("on", b.dataset.tab === t));
    $$(".view").forEach(v => (v.hidden = v.dataset.view !== t));
    if (t === "exercicios") renderLib();
    if (t === "progresso") renderProgress();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.addEventListener("click", ev => {
    const t = ev.target.closest("[data-tab],[data-start],[data-open],[data-ex],[data-grupo],[data-filtro],[data-continue],[data-solo],[data-close-sheet],[data-close],[data-set],[data-modo]");
    if (!t) return;

    if (t.dataset.modo) return setModo(t.dataset.modo);
    if (t.dataset.tab) return setTab(t.dataset.tab);
    if (t.dataset.grupo) {
      state.filtro = t.dataset.grupo; state.busca = ""; $("#busca").value = "";
      setTab("exercicios");
      return;
    }
    if (t.dataset.filtro) { state.filtro = t.dataset.filtro; renderLib(); return; }
    if (t.dataset.closeSheet) { closeSheet(); return; }
    if (t.dataset.close !== undefined) { closeSheet(); return; }
    if (t.dataset.ex) {
      const inSheet = !!t.closest(".sheet");
      if (inSheet) return openExercise(t.dataset.ex);
      return openExercise(t.dataset.ex);
    }
    if (t.dataset.open) return openWorkout(t.dataset.open);
    if (t.dataset.solo) { const id = t.dataset.solo; closeSheet(); startWorkout(null, id); return; }
    if (t.dataset.start) { const id = t.dataset.start; startWorkout(id); return; }
    if (t.dataset.continue) {
      const part = getPart();
      if (!part) return toast("Nada para continuar");
      startWorkout(part.wid);
      return;
    }
    if (t.dataset.set !== undefined) {
      if (!P || P.restEndAt) return;
      const i = Number(t.dataset.set), feitos = P.feitos[P.idx];
      if (feitos.has(i)) { feitos.delete(i); savePart(); renderPlayer(); }
      else if (i <= feitos.size) { feitos.add(i); savePart(); renderPlayer(); if (feitos.size < currentItem().sets) startRest(); }
      return;
    }
  });

  // player buttons
  $("#fecharPlayer").addEventListener("click", () => {
    if (P && doneSets() > 0) {
      if (!confirm("Fechar o treino agora? O progresso fica salvo para continuar depois.")) return;
    }
    closePlayer();
  });
  $("#pPrev").addEventListener("click", prevExercise);
  $("#pNext").addEventListener("click", () => {
    const it = currentItem();
    if (P.feitos[P.idx].size >= it.sets) nextExercise();
    else if (confirm("Ainda faltam séries neste exercício. Passar para o próximo?")) nextExercise();
  });
  $("#pAcao").addEventListener("click", () => {
    if (!P) return;
    stopRest();
    const it = currentItem();
    if (P.workEndAt) { stopWork(); renderPlayer(); return; }
    if (P.feitos[P.idx].size >= it.sets) {
      if (P.idx === P.w.itens.length - 1) openResumo(); else nextExercise();
      return;
    }
    if (isTimed(it)) startWork();
    else finishSet(false);
  });
  $("#pResetSet").addEventListener("click", () => {
    if (!P) return;
    P.feitos[P.idx].clear();
    stopWork(); stopRest();
    savePart(); renderPlayer();
    toast("Séries deste exercício reiniciadas");
  });
  $("#restSkip").addEventListener("click", () => { stopRest(); renderPlayer(); });
  $("#resumoOk").addEventListener("click", saveResumo);
  $("#resumoDescarte").addEventListener("click", discardResumo);

  $("#busca").addEventListener("input", e => { state.busca = e.target.value; renderLib(); });
  $("#limpar").addEventListener("click", () => {
    if (!getHist().length) return toast("Histórico já está vazio");
    if (!confirm("Apagar todo o histórico de treinos? Não dá para desfazer.")) return;
    setHist([]); setPart(null); renderProgress(); renderHome();
    toast("Histórico apagado");
  });

  // install
  let deferred = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); deferred = e;
    $("#installBtn").classList.remove("hidden");
  });
  $("#installBtn").addEventListener("click", async () => {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice;
    deferred = null;
    $("#installBtn").classList.add("hidden");
  });
  window.addEventListener("appinstalled", () => $("#installBtn").classList.add("hidden"));

  // init
  renderHome();
  renderProgress();
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
