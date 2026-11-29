const app = document.getElementById("app");
const $ = (s) => app.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = {
  get: (k) => { try { return JSON.parse(localStorage.getItem("arvr." + k)) || []; } catch { return []; } },
  set: (k, v) => { try { localStorage.setItem("arvr." + k, JSON.stringify(v)); } catch {} }
};
const chapterOptions = () => `<option value="0">Tous les chapitres</option>` + CHAPTERS.map(c => `<option value="${c.id}">Ch.${c.id} — ${c.short}</option>`).join("");
// Mélange les options et mémorise l'indice de la bonne réponse.
const prepare = (item) => { const options = shuffle(item.options); return { ch: item.ch, text: item.text, why: item.why, options, answer: options.indexOf(item.options[0]), src: item.text }; };

// Effets arcade (désactivés si l'utilisateur réduit les animations).
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function burst(n) {
  if (calm()) return;
  const colors = ["#ff2bd6", "#00f0ff", "#faff00", "#39ff88", "#ff8a00"];
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i"); p.className = "confetti";
    p.style.cssText = `left:${Math.random() * 100}vw;background:${colors[i % 5]};animation-delay:${Math.random() * .4}s;animation-duration:${1.2 + Math.random() * 1.4}s;--dx:${Math.random() * 160 - 80}px`;
    p.onanimationend = () => p.remove();
    document.body.append(p);
  }
}
function floatText(text) {
  if (calm()) return;
  const p = document.createElement("span"); p.className = "float"; p.textContent = text;
  p.onanimationend = () => p.remove();
  document.body.append(p);
}

function home() {
  app.innerHTML = `<h1>Prêt pour le QCM de Réalité Virtuelle ?</h1>
  <p class="muted">5 chapitres résumés, ${QCM.length} questions, ${CARDS.length} flashcards. Commencez par les résumés, testez-vous, puis défiez vos collègues.</p>
  <p><a class="btn primary" href="resume.pdf" download="Resume_AR_VR.pdf">⬇ Télécharger le résumé PDF</a></p>
  <div class="grid">
    <a class="card" href="#fiches"><h3>📚 Résumés</h3>Cours résumé, schémas, idées clés et mini-tests.</a>
    <a class="card" href="#qcm"><h3>✅ QCM</h3>Correction immédiate et révision des erreurs.</a>
    <a class="card" href="#flash"><h3>🃏 Flashcards</h3>Mémorisez les définitions.</a>
    <a class="card" href="#dof"><h3>🧊 3DoF / 6DoF</h3>Manipulez les degrés de liberté.</a>
    <a class="card" href="#duel"><h3>⚔️ Duel en direct</h3>Créez un salon et jouez en temps réel.</a>
    <a class="card" href="#classement"><h3>🏆 Classement</h3>Les meilleurs scores des duels.</a>
  </div>`;
}

function fiches(ch = 1) {
  const r = RESUMES.find(x => x.ch === ch);
  app.innerHTML = `<h1>Résumés</h1><div class="row chips">${CHAPTERS.map(c => `<button data-c="${c.id}" class="${c.id === ch ? "on" : ""}">${c.id}. ${c.short}</button>`).join("")}</div>
  <nav class="card toc" aria-label="Sommaire">${r.sections.map(([title], i) => `<button data-s="s${ch}-${i + 1}">${i + 1}. ${title}</button>`).join("")}</nav>
  <article class="card resume">${renderResume(r)}</article>`;
  app.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { fiches(+b.dataset.c); scrollTo(0, 0); });
  // Défilement sans toucher à l'URL : le hash sert déjà au routage.
  app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => document.getElementById(b.dataset.s).scrollIntoView({ behavior: calm() ? "auto" : "smooth" }));
}

function quiz() {
  const missed = store.get("missed");
  app.innerHTML = `<h1>QCM d'entraînement</h1><div class="card">
    <p><label>Chapitre <select id="ch">${chapterOptions()}</select></label></p>
    <p><label>Nombre de questions <select id="n"><option>10</option><option selected>20</option><option>40</option><option value="999">Toutes</option></select></label></p>
    <div class="row"><button class="primary" id="go">Commencer</button>
    <button id="redo" ${missed.length ? "" : "disabled"}>Refaire mes erreurs (${missed.length})</button></div></div>`;
  $("#go").onclick = () => { const c = +$("#ch").value; run(shuffle(QCM.filter(x => !c || x.ch === c)).slice(0, +$("#n").value)); };
  $("#redo").onclick = () => run(shuffle(QCM.filter(x => missed.includes(x.text))));

  function run(list) {
    const qs = list.map(prepare); let i = 0, score = 0, streak = 0; const wrong = [];
    const show = () => {
      const x = qs[i];
      app.innerHTML = `<div class="bar"><i style="width:${i / qs.length * 100}%"></i></div>
      <div class="card"><p class="muted">Question ${i + 1}/${qs.length} · Chapitre ${x.ch} · Score ${score}</p><h2>${esc(x.text)}</h2>
      <div class="opts">${x.options.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div><div id="fb" aria-live="polite"></div></div>`;
      const buttons = app.querySelectorAll("[data-k]");
      buttons.forEach(b => b.onclick = () => {
        const k = +b.dataset.k, ok = k === x.answer;
        buttons.forEach(o => o.disabled = true);
        buttons[x.answer].classList.add("good");
        let m = store.get("missed").filter(t => t !== x.src);
        if (ok) { score++; streak++; burst(24); if (streak > 1) floatText("COMBO x" + streak); }
        else { streak = 0; b.classList.add("bad"); wrong.push(x); m.push(x.src); }
        store.set("missed", m);
        $("#fb").innerHTML = `<p><b>${ok ? "✔ Correct" : "✘ Incorrect"}</b> ${esc(x.why)}</p><button class="primary" id="next">Suivant</button>`;
        $("#next").onclick = () => { ++i < qs.length ? show() : end(); };
        $("#next").focus();
      });
    };
    const end = () => {
      if (score / qs.length >= .7) burst(150);
      app.innerHTML = `<div class="card"><h1>${score}/${qs.length} (${Math.round(score / qs.length * 100)} %)</h1><button class="primary" id="again">Nouveau QCM</button></div>` +
        wrong.map(x => `<div class="card"><b>${esc(x.text)}</b><br>✔ ${esc(x.options[x.answer])}<br><span class="muted">${esc(x.why)}</span></div>`).join("");
      $("#again").onclick = quiz;
    };
    show();
  }
}

function flash(ch = 0, onlyUnknown = false) {
  let deck = shuffle(CARDS.filter(c => (!ch || c[0] === ch) && (!onlyUnknown || !store.get("known").includes(c[1]))));
  let i = 0, back = false;
  const draw = () => {
    const known = store.get("known"), c = deck[i];
    app.innerHTML = `<h1>Flashcards</h1><div class="row"><select id="ch" aria-label="Chapitre">${chapterOptions()}</select>
      <label><input type="checkbox" id="un" ${onlyUnknown ? "checked" : ""}> seulement à revoir</label>
      <span class="muted">${CARDS.filter(x => known.includes(x[1])).length}/${CARDS.length} maîtrisées</span></div>` +
      (c ? `<p><button class="flip card ${back ? "back" : ""}" id="card">${back ? esc(c[2]) : `<b>${esc(c[1])}</b>`}<br><small class="muted">Ch.${c[0]} · ${i + 1}/${deck.length} · toucher pour retourner</small></button></p>
      <div class="row"><button id="no">🔁 À revoir</button><button class="primary" id="yes">✔ Je sais</button></div>`
        : `<div class="card">Paquet terminé 🎉 <button id="restart">Recommencer</button></div>`);
    $("#ch").value = ch;
    $("#ch").onchange = (e) => flash(+e.target.value, onlyUnknown);
    $("#un").onchange = (e) => flash(ch, e.target.checked);
    if (!c) { $("#restart").onclick = () => flash(ch, onlyUnknown); return; }
    $("#card").onclick = () => { back = !back; draw(); $("#card").focus(); };
    const mark = (yes) => { const k = store.get("known").filter(t => t !== c[1]); if (yes) k.push(c[1]); store.set("known", k); i++; back = false; draw(); };
    $("#yes").onclick = () => mark(true);
    $("#no").onclick = () => mark(false);
  };
  draw();
}

// Les groupes couvrent des intervalles : un chapitre peut avoir moins de questions que demandé.
const BOARDS = [["5 questions", 1, 5], ["10 questions", 6, 10], ["20 questions", 11, 20], ["30 questions", 21, 30]];
async function leaderboard(g = 1) {
  app.innerHTML = `<h1>🏆 Classement</h1><div class="row chips">${BOARDS.map((b, i) => `<button data-g="${i}" class="${i === g ? "on" : ""}">${b[0]}</button>`).join("")}</div>
  <div class="card" id="list"><p class="muted">Chargement…</p></div><p class="muted">20 meilleurs scores des duels. Classement amical : les scores ne sont pas vérifiés.</p>`;
  app.querySelectorAll("[data-g]").forEach(b => b.onclick = () => leaderboard(+b.dataset.g));
  const list = $("#list");
  const rows = await cloud.topScores(BOARDS[g][1], BOARDS[g][2]);
  if (!list.isConnected) return; // l'utilisateur a changé de page
  list.innerHTML = !rows ? `<p>Classement indisponible pour le moment.</p>`
    : !rows.length ? `<p>Aucun score dans cette catégorie. Lancez un duel !</p>`
    : `<ol class="board">${rows.map(r => `<li>${esc(r.name)} — ${Number(r.score)} pts <span class="muted">· ${Number(r.questions)} q. · ${new Date(r.created_at).toLocaleDateString("fr-FR")}</span></li>`).join("")}</ol>`;
}

function dof() {
  const axes = [["yaw","Yaw (« non »)",-180,180,"r"],["pitch","Pitch (« oui »)",-90,90,"r"],["roll","Roll (épaule)",-90,90,"r"],["x","X gauche / droite",-100,100,"t"],["y","Y haut / bas",-70,70,"t"],["z","Z avant / arrière",-200,200,"t"]];
  app.innerHTML = `<h1>3DoF ou 6DoF ?</h1><p>Bougez les curseurs. En 3DoF les translations ne sont pas suivies.</p>
  <div class="card"><div class="row chips"><button id="d3">Casque 3DoF</button><button id="d6" class="on">Casque 6DoF</button></div>
  <div class="stage"><div class="cube" id="cube">${[["Avant",""],["Arrière","rotateY(180deg)"],["Droite","rotateY(90deg)"],["Gauche","rotateY(-90deg)"],["Haut","rotateX(90deg)"],["Bas","rotateX(-90deg)"]].map(([n, r]) => `<div style="transform:${r} translateZ(55px)">${n}</div>`).join("")}</div></div>
  <div class="sliders">${axes.map(a => `<label>${a[1]}<input type="range" id="${a[0]}" data-t="${a[4]}" min="${a[2]}" max="${a[3]}" value="0"></label>`).join("")}</div></div>`;
  let six = true;
  const v = (id) => +$("#" + id).value;
  const update = () => { $("#cube").style.transform = `translate3d(${six ? v("x") : 0}px,${six ? -v("y") : 0}px,${six ? v("z") : 0}px) rotateY(${v("yaw")}deg) rotateX(${v("pitch")}deg) rotateZ(${v("roll")}deg)`; };
  const mode = (s) => { six = s; $("#d6").classList.toggle("on", s); $("#d3").classList.toggle("on", !s); app.querySelectorAll('[data-t="t"]').forEach(e => e.disabled = !s); update(); };
  $("#d3").onclick = () => mode(false); $("#d6").onclick = () => mode(true);
  app.querySelectorAll("input[type=range]").forEach(e => e.oninput = update);
  update();
}
