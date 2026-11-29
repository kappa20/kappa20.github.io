// Supabase : classement enregistré (table "scores"), salons publics (Realtime Presence)
// et messages du duel (Realtime Broadcast).
// La clé "publishable" est faite pour être publique ; les droits sont limités par les règles RLS.
const cloud = (() => {
  const URL_ = "https://duhrnhjxkglwbhkkjyie.supabase.co";
  const KEY = "sb_publishable_PIlUIUKikvU4dupT3WUM9Q_--tYRRcK";
  const db = window.supabase ? window.supabase.createClient(URL_, KEY, { auth: { persistSession: false } }) : null;
  let channel = null, ready = false, mine = null, listener = null;

  // Les données de présence viennent d'autres visiteurs : on les valide.
  const rooms = () => Object.values(channel ? channel.presenceState() : {}).flat()
    .filter(r => /^[A-Z0-9]{5}$/.test(r.code))
    .map(r => ({ code: r.code, host: String(r.host).slice(0, 16), chapter: Number(r.chapter) || 0, questions: Number(r.questions) || 0, players: Number(r.players) || 1 }));

  function connect() {
    if (!db || channel) return;
    channel = db.channel("arvr-lobbies");
    channel.on("presence", { event: "sync" }, () => listener && listener(rooms()))
      .subscribe((status) => {
        ready = status === "SUBSCRIBED";
        if (ready && mine) channel.track(mine);
        if (!ready && status !== "CLOSED" && listener) listener(null);
      });
  }

  return {
    // fn reçoit la liste des salons, ou null si le service est injoignable.
    watchRooms(fn) { listener = fn; if (!db) return fn(null); connect(); if (ready) fn(rooms()); },
    unwatchRooms() { listener = null; },
    publishRoom(room) { mine = room; connect(); if (ready) channel.track(room); },
    hideRoom() { if (!mine) return; mine = null; if (ready) channel.untrack(); },
    // Canal d'une partie. id vaut "host" pour l'hôte. Les messages passent par le serveur
    // (WebSocket), donc pas de connexion directe entre joueurs à établir.
    openRoom(code, id, { onReady, onMessage, onLeave }) {
      if (!db) return null;
      const ch = db.channel("arvr-duel-" + code, { config: { presence: { key: id } } });
      let closed = false;
      const has = (key) => Boolean(ch.presenceState()[key]);
      ch.on("broadcast", { event: "msg" }, ({ payload }) => { if (!closed && payload) onMessage(payload); })
        // Délai de grâce : une brève coupure ne doit pas exclure un joueur.
        .on("presence", { event: "leave" }, ({ key }) => setTimeout(() => { if (!closed && !has(key)) onLeave(key); }, 5000))
        .subscribe(async (status) => {
          if (closed || status !== "SUBSCRIBED") return;
          await ch.track({ id });
          if (!closed) onReady();
        });
      return {
        has,
        send(payload) { if (!closed) ch.send({ type: "broadcast", event: "msg", payload }); },
        close() { closed = true; db.removeChannel(ch); }
      };
    },
    async saveScores(rows) {
      if (!db) return false;
      const { error } = await db.from("scores").insert(rows);
      return !error;
    },
    async topScores(min, max) {
      if (!db) return null;
      const { data, error } = await db.from("scores").select("name,score,questions,created_at")
        .gte("questions", min).lte("questions", max)
        .order("score", { ascending: false }).order("created_at", { ascending: true }).limit(20);
      return error ? null : data;
    }
  };
})();
