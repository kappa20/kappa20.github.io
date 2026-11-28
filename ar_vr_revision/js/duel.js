// Duel temps réel en pair à pair (WebRTC via PeerJS). L'hôte fait autorité : questions, chrono, scores.
const PREFIX = "arvr-duel-kz-";
const LIMIT = 20; // secondes par question
const PAUSE = 5;  // secondes d'affichage de la correction avant la suite
let net = null; // session en cours

function leaveDuel() {
  cloud.unwatchRooms();
  if (!net) return;
  cloud.hideRoom();
  clearInterval(net.tick); clearTimeout(net.timer); clearTimeout(net.wait);
  const peer = net.peer; net = null;
  if (peer) peer.destroy();
}

function duel(message = "") {
  leaveDuel();
  cloud.unwatchRooms();
  const code = (location.hash.split("/")[1] || "").toUpperCase();
  app.innerHTML = `<h1>⚔️ Duel en direct</h1>${message ? `<p class="trap">${esc(message)}</p>` : ""}
  <div class="card"><label>Votre pseudo <input id="name" maxlength="16" autocomplete="off"></label></div>
  <div class="grid">
    <div class="card"><h3>Créer un salon</h3>
      <p><select id="ch" aria-label="Chapitre">${chapterOptions()}</select></p>
      <p><label>Questions <select id="n"><option>5</option><option selected>10</option><option>20</option><option>30</option></select></label></p>
      <p><label><input type="checkbox" id="public"> Salon public (visible par tous)</label></p>
      <button class="primary" id="create">Créer</button></div>
    <div class="card"><h3>Rejoindre</h3><p><input id="code" maxlength="5" placeholder="CODE" aria-label="Code du salon" value="${esc(code)}"></p><button class="primary" id="join">Rejoindre</button></div>
  </div>
  <div class="card"><h3>Salons ouverts</h3><div id="rooms" aria-live="polite"><p class="muted">Recherche…</p></div></div>
  <p class="muted">Les pseudos et les scores finaux sont enregistrés dans le classement, visible par tous.</p>
  <p class="muted">L'hôte doit garder son onglet ouvert. ${LIMIT} s par question. Dès que tout le monde a répondu, la correction s'affiche puis la question suivante démarre seule. Plus vous répondez vite, plus vous gagnez de points. Certains réseaux (université, entreprise) bloquent le pair à pair : essayez alors le partage de connexion mobile.</p>`;
  const name = () => $("#name").value.trim().slice(0, 16) || "Joueur";
  $("#create").onclick = () => host(name(), +$("#ch").value, +$("#n").value, $("#public").checked);
  $("#join").onclick = () => { const c = $("#code").value.trim().toUpperCase(); if (c) join(name(), c); };
  cloud.watchRooms((list) => {
    const box = $("#rooms"); if (!box) return;
    if (!list) return box.innerHTML = `<p class="muted">Liste indisponible. Vous pouvez toujours rejoindre avec un code.</p>`;
    box.innerHTML = list.length ? list.map(r => `<p class="row room"><button class="primary" data-room="${r.code}">Rejoindre</button>
      <span><b>${esc(r.host)}</b> · ${r.chapter ? "Ch." + r.chapter : "Tous les chapitres"} · ${r.questions} questions · ${r.players} joueur(s)</span></p>`).join("")
      : `<p class="muted">Aucun salon public pour le moment. Créez le vôtre !</p>`;
    box.querySelectorAll("[data-room]").forEach(b => b.onclick = () => join(name(), b.dataset.room));
  });
}

const waiting = (text) => { app.innerHTML = `<div class="card"><p>${esc(text)}</p><button id="quit">Annuler</button></div>`; $("#quit").onclick = () => duel(); };

/* ---------- Hôte ---------- */
function host(name, ch, n, isPublic) {
  if (typeof Peer === "undefined") return duel("Module réseau non chargé.");
  const code = Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
  const peer = new Peer(PREFIX + code);
  cloud.unwatchRooms();
  const s = net = { isHost: true, peer, code, me: "host", isPublic, ch, hostName: name, phase: "lobby", i: -1,
    players: new Map([["host", { name, score: 0, conn: null }]]),
    qs: shuffle(QCM.filter(x => !ch || x.ch === ch)).slice(0, n).map(prepare) };
  waiting("Création du salon…");
  s.wait = setTimeout(() => { if (net === s && !s.ready) duel("Serveur de mise en relation injoignable."); }, 15000);
  peer.on("open", () => { if (net !== s) return; s.ready = true; lobby(); });
  peer.on("error", (e) => { if (net === s && !s.ready) duel("Impossible de créer le salon (" + e.type + "). Réessayez."); });
  peer.on("disconnected", () => { if (net === s && !peer.destroyed) peer.reconnect(); });
  peer.on("connection", (conn) => {
    conn.on("data", (m) => {
      if (net !== s || !m) return;
      if (m.type === "hello") {
        if (s.phase !== "lobby") return conn.send({ type: "refused", reason: "La partie a déjà commencé." });
        const taken = [...s.players.values()].map(p => p.name);
        const base = String(m.name || "Joueur").slice(0, 16); let nm = base, k = 2;
        while (taken.includes(nm)) nm = base + " " + k++;
        s.players.set(conn.peer, { name: nm, score: 0, conn });
        lobby();
      } else if (m.type === "answer" && m.i === s.i) record(conn.peer, m.k);
    });
    const gone = () => {
      if (net !== s || !s.players.delete(conn.peer)) return;
      if (s.phase === "lobby") lobby(); else if (s.phase === "question") maybeReveal();
    };
    conn.on("close", gone); conn.on("error", gone);
  });
}

const ranking = () => [...net.players].map(([id, p]) => ({ id, name: p.name, score: p.score })).sort((a, b) => b.score - a.score);
function broadcast(msg) {
  for (const [id, p] of net.players) if (p.conn && p.conn.open) p.conn.send({ ...msg, you: id });
  render({ ...msg, you: "host" });
}
function lobby() {
  if (net.isPublic) cloud.publishRoom({ code: net.code, host: net.hostName, chapter: net.ch, questions: net.qs.length, players: net.players.size });
  broadcast({ type: "lobby", code: net.code, names: [...net.players.values()].map(p => p.name) });
}

function nextQuestion() {
  const s = net; s.i++;
  cloud.hideRoom(); // partie commencée : le salon n'est plus proposé
  if (s.i >= s.qs.length) {
    s.phase = "end";
    const final = ranking();
    broadcast({ type: "end", board: final });
    // Seul l'hôte enregistre, une fois par partie.
    cloud.saveScores(final.map(p => ({ name: p.name, score: p.score, questions: s.qs.length })))
      .then(ok => { const el = net === s && $("#saved"); if (el) el.textContent = ok ? "✔ Scores enregistrés dans le classement" : "Scores non enregistrés (service injoignable)."; });
    return;
  }
  s.phase = "question"; s.answers = new Map(); s.start = Date.now();
  const x = s.qs[s.i];
  broadcast({ type: "question", i: s.i, total: s.qs.length, text: x.text, options: x.options });
  s.timer = setTimeout(reveal, LIMIT * 1000 + 500);
}
function record(id, k) {
  const s = net;
  if (s.phase !== "question" || !s.players.has(id) || s.answers.has(id)) return;
  const left = Math.max(0, 1 - (Date.now() - s.start) / (LIMIT * 1000));
  const points = k === s.qs[s.i].answer ? 500 + Math.round(500 * left) : 0;
  s.answers.set(id, { k, points });
  s.players.get(id).score += points;
  maybeReveal();
}
function maybeReveal() { if ([...net.players.keys()].every(id => net.answers.has(id))) reveal(); }
function reveal() {
  const s = net;
  if (!s || s.phase !== "question") return;
  clearTimeout(s.timer); s.phase = "reveal";
  const x = s.qs[s.i];
  broadcast({ type: "reveal", answer: x.answer, why: x.why, board: ranking(), picks: Object.fromEntries(s.answers), last: s.i === s.qs.length - 1 });
  s.timer = setTimeout(nextQuestion, PAUSE * 1000); // enchaînement automatique
}

/* ---------- Invité ---------- */
function join(name, code) {
  if (typeof Peer === "undefined") return duel("Module réseau non chargé.");
  const peer = new Peer();
  const s = net = { isHost: false, peer, code };
  waiting("Connexion au salon " + code + "…");
  const fail = (text) => { if (net === s) duel(text); };
  s.wait = setTimeout(() => fail("Connexion impossible. Vérifiez le code ou changez de réseau."), 15000);
  peer.on("error", (e) => fail(e.type === "peer-unavailable" ? "Salon introuvable : vérifiez le code." : "Erreur réseau (" + e.type + ")."));
  peer.on("open", () => {
    if (net !== s) return;
    const conn = s.conn = peer.connect(PREFIX + code, { reliable: true });
    conn.on("open", () => { clearTimeout(s.wait); conn.send({ type: "hello", name }); });
    conn.on("data", (m) => { if (net !== s) return; m.type === "refused" ? fail(m.reason) : render(m); });
    conn.on("close", () => { if (net === s && s.phase !== "end") fail("L'hôte a quitté la partie."); });
  });
}

/* ---------- Affichage commun ---------- */
const board = (list, you) => `<ol class="board">${list.map(p => `<li class="${p.id === you ? "me" : ""}">${esc(p.name)} — ${Number(p.score)} pts</li>`).join("")}</ol>`;

function render(m) {
  const s = net; if (!s) return;
  s.phase = s.isHost ? s.phase : m.type;
  clearInterval(s.tick);
  if (m.type === "lobby") {
    const link = location.href.split("#")[0] + "#duel/" + m.code;
    app.innerHTML = `<div class="card"><p class="muted">Code du salon</p><div class="code">${esc(m.code)}</div>
      <p class="row"><button id="copy">📋 Copier le lien d'invitation</button></p>
      <h3>Joueurs (${m.names.length})</h3><ul>${m.names.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
      <div class="row">${s.isHost ? `<button class="primary" id="start">Lancer la partie</button>` : `<span>En attente de l'hôte…</span>`}<button id="quit">Quitter</button></div></div>`;
    $("#copy").onclick = (e) => { const b = e.target; navigator.clipboard.writeText(link).then(() => b.textContent = "✔ Lien copié", () => b.textContent = link); };
    if (s.isHost) $("#start").onclick = nextQuestion;
  } else if (m.type === "question") {
    s.question = m; s.picked = null;
    app.innerHTML = `<div class="bar"><i id="time" style="width:100%"></i></div><div class="card"><p class="muted">Question ${m.i + 1}/${m.total} · <span id="sec">${LIMIT}</span> s</p>
      <h2>${esc(m.text)}</h2><div class="opts">${m.options.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div><p id="fb" aria-live="polite"></p></div><button id="quit">Quitter</button>`;
    const end = Date.now() + LIMIT * 1000;
    s.tick = setInterval(() => {
      const left = Math.max(0, end - Date.now()), bar = $("#time");
      if (!bar) return clearInterval(s.tick);
      bar.style.width = left / (LIMIT * 10) + "%"; bar.parentElement.classList.toggle("low", left < 5000); $("#sec").textContent = Math.ceil(left / 1000);
    }, 100);
    const buttons = app.querySelectorAll("[data-k]");
    buttons.forEach(b => b.onclick = () => {
      s.picked = +b.dataset.k;
      buttons.forEach(o => o.disabled = true); b.classList.add("picked");
      $("#fb").textContent = "Réponse envoyée, en attente des autres…";
      if (s.isHost) record("host", s.picked); else s.conn.send({ type: "answer", i: m.i, k: s.picked });
    });
  } else if (m.type === "reveal") {
    const x = s.question, mine = m.picks[m.you];
    app.innerHTML = `<div class="card"><h2>${esc(x.text)}</h2><div class="opts">${x.options.map((o, k) => `<button disabled class="${k === m.answer ? "good" : mine && k === mine.k ? "bad" : ""}">${esc(o)}</button>`).join("")}</div>
      <p><b>${mine ? (mine.points ? "✔ +" + Number(mine.points) + " pts" : "✘ Raté") : "⏱ Pas de réponse"}</b> ${esc(m.why)}</p></div>
      <div class="card"><h3>Classement</h3>${board(m.board, m.you)}</div>
      <p class="next">${m.last ? "Podium" : "Question suivante"} dans <b id="count">${PAUSE}</b> s</p><div class="bar drain"><i style="animation-duration:${PAUSE}s"></i></div>
      <button id="quit">Quitter</button>`;
    const nextAt = Date.now() + PAUSE * 1000;
    s.tick = setInterval(() => { const c = $("#count"); if (!c) return clearInterval(s.tick); c.textContent = Math.max(0, Math.ceil((nextAt - Date.now()) / 1000)); }, 200);
    if (mine && mine.points) { burst(40); floatText("+" + Number(mine.points)); }
  } else if (m.type === "end") {
    burst(180);
    app.innerHTML = `<div class="card winner"><h1>🏆 ${esc(m.board[0].name)} gagne !</h1>${board(m.board, m.you)}<p class="muted" id="saved"></p></div><div class="row"><button class="primary" id="quit">Nouveau duel</button><a class="btn" href="#classement">Voir le classement</a></div>`;
  }
  const quit = $("#quit"); if (quit) quit.onclick = () => duel();
}

/* ---------- Routage (chargé en dernier) ---------- */
const ROUTES = { accueil: home, fiches: () => fiches(), qcm: quiz, flash: () => flash(), dof, duel: () => duel(), classement: () => leaderboard() };
function route() {
  const key = location.hash.slice(1).split("/")[0];
  const name = ROUTES[key] ? key : "accueil";
  leaveDuel();
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + name));
  ROUTES[name]();
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
addEventListener("beforeunload", (e) => { if (net) e.preventDefault(); });
route();
