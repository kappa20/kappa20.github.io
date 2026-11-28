// Supabase : classement enregistré (table "scores") et salons publics (Realtime Presence).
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
