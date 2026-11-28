// Schémas SVG partagés par le site et le PDF.
const VISUALS = (() => {
  const colors = ["#4f46e5","#0891b2","#059669","#d97706","#dc2626","#7c3aed"];
  const wrap = (w, h, label, body) => `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const box = (x, y, w, h, c, title, sub) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}"/>` +
    `<text x="${x+w/2}" y="${y+h/2+(sub?-3:4)}" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">${title}</text>` +
    (sub ? `<text x="${x+w/2}" y="${y+h/2+13}" text-anchor="middle" fill="#fff" font-size="9.5">${sub}</text>` : "");
  // Chaîne verticale ou horizontale en deux rangées, lisible sur mobile et A4.
  const flow = (label, steps, loop) => {
    const per = 3, W = 420, rows = Math.ceil(steps.length / per);
    let s = "";
    steps.forEach(([t, sub], i) => {
      const r = Math.floor(i / per), col = i % per, x = 5 + col * 142, y = 8 + r * 70;
      s += box(x, y, 124, 44, colors[i % colors.length], `${i+1}. ${t}`, sub);
      if (i < steps.length - 1) s += col < per - 1
        ? `<text x="${x+133}" y="${y+28}" text-anchor="middle" font-size="16" fill="currentColor">→</text>`
        : `<path d="M${x+62} ${y+44} V${y+57} H67 V${y+68}" fill="none" stroke="currentColor" marker-end="url(#ah)"/>`;
    });
    const H = rows * 70 + (loop ? 16 : 0);
    if (loop) s += `<text x="${W/2}" y="${H-6}" text-anchor="middle" font-size="11" fill="currentColor">↻ ${loop}</text>`;
    return wrap(W, H, label, `<defs><marker id="ah" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>` + s);
  };
  return {
    continuum: wrap(420, 92, "Continuum réel virtuel",
      ["Monde réel","AR","MR","VR"].map((t, i) => box(5 + i*104, 22, 98, 36, colors[i], t)).join("") +
      `<text x="5" y="14" font-size="11" fill="currentColor">+ réel</text><text x="415" y="14" text-anchor="end" font-size="11" fill="currentColor">+ virtuel →</text>` +
      `<path d="M109 66 V74 H415 V66" fill="none" stroke="currentColor"/><text x="262" y="88" text-anchor="middle" font-size="11" fill="currentColor">XR = AR + MR + VR</text>`),
    boucle: flow("Boucle XR", [["Utilisateur","bouge"],["Capteurs","mesurent"],["Tracking","estime la pose"],["Application","adapte la scène"],["Rendu","calcule les images"],["Affichage","l'utilisateur voit"]], "et la boucle recommence"),
    dof: wrap(420, 150, "3 degrés et 6 degrés de liberté",
      box(5, 8, 200, 30, colors[0], "3DoF : rotations") + box(215, 8, 200, 30, colors[2], "+ translations = 6DoF") +
      [["Yaw ↔","« non »"],["Pitch ↕","« oui »"],["Roll ⟳","vers l'épaule"]].map(([a,b],i) => box(5, 46+i*34, 200, 30, "#6366f1", a, b)).join("") +
      [["X","gauche / droite"],["Y","se lever / baisser"],["Z","avancer / reculer"]].map(([a,b],i) => box(215, 46+i*34, 200, 30, "#10b981", a, b)).join("")),
    pile: wrap(420, 200, "Pile logicielle XR",
      [["Application","scénario : formation, visite"],["Moteur 3D (Unity)","scènes, rendu, physique"],["API (OpenXR)","langage commun standard"],["Runtime XR","tracking, affichage"],["Matériel","casque, capteurs, contrôleurs"]]
        .map(([a,b],i) => box(80, 4+i*39, 260, 35, colors[i], a, b)).join("")),
    unity: flow("Hiérarchie Unity", [["Scene","le monde"],["GameObject","conteneur"],["Components","capacités"],["Scripts","comportements"],["OpenXR","interface XR"],["XR Origin","l'utilisateur"]]),
    interaction: flow("Boucle d'interaction", [["Perception","je vois la pièce"],["Intention","je la veux"],["Action","grip"],["Réponse","pièce saisie"],["Feedback","surbrillance, son"]], "le feedback nourrit l'action suivante"),
    events: flow("Hover, Select, Activate", [["Hover","je vise"],["Select","je choisis"],["Activate","j'utilise"]]),
    vision: flow("Architecture Vision VR", [["Caméra","acquérir"],["Vision","interpréter"],["Résultat","OPEN, 0.92"],["Communication","transmettre"],["Unity","décider"],["Porte","agir + feedback"]])
  };
})();

// Rendu d'une fiche (utilisé par le site et resume.html).
function renderFiche(f) {
  const ch = CHAPTERS.find(c => c.id === f.ch);
  let h = `<h2>Chapitre ${ch.id} — ${ch.title}</h2>`;
  for (const s of f.sections) {
    h += `<section>`;
    if (s.h) h += `<h3>${s.h}</h3>`;
    if (s.visual) h += VISUALS[s.visual];
    if (s.code) h += `<pre><code>${s.code.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</code></pre>`;
    if (s.table) h += `<div class="scroll"><table><thead><tr>${s.table[0].map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${s.table.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    if (s.list) h += `<ul>${s.list.map(li=>`<li>${li}</li>`).join("")}</ul>`;
    h += `</section>`;
  }
  return h + `<p class="trap"><b>Piège à éviter :</b> ${f.trap}</p>`;
}
