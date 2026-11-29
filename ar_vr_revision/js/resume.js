// Résumés détaillés par chapitre (source unique du site et du PDF).
const RESUMES = (() => {
  const p = (t) => `<p>${t}</p>`;
  const h = (t) => `<h4>${t}</h4>`;
  const def = (t) => `<p class="def"><b>Définition :</b> ${t}</p>`;
  const ul = (...l) => `<ul>${l.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const ol = (...l) => `<ol>${l.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const ex = (...l) => `<p><b>Exemples :</b></p>${ul(...l)}`;
  const tbl = (head, ...rows) => `<div class="scroll"><table><thead><tr>${head.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const keep = (t) => `<p class="keep"><b>À retenir :</b> ${t}</p>`;
  const exam = (t) => `<p class="exam"><b>Important pour l'examen :</b> ${t}</p>`;
  const chain = (...l) => `<ol class="chain">${l.map(x => `<li>${x}</li>`).join("")}</ol>`;
  const code = (t) => `<pre><code>${t.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</code></pre>`;
  const fig = (name) => VISUALS[name];

  return [
    /* ================= Chapitre 1 ================= */
    { ch: 1, sections: [
      ["Les technologies immersives : VR, AR, MR et XR",
        p("L'objectif des technologies immersives est de modifier notre perception du monde en utilisant des éléments numériques.") +
        p("Il existe trois situations principales :") +
        ul("Visiter un bâtiment qui n'existe pas encore → <b>VR</b>.", "S'entraîner dans une usine dangereuse simulée → <b>VR</b>.", "Voir des instructions numériques sur une vraie machine → <b>AR</b>.")],
      ["Réalité Virtuelle (VR)",
        def("La Réalité Virtuelle (<i>Virtual Reality</i>) permet à l'utilisateur de vivre une expérience dans un environnement numérique simulé, qu'il peut explorer et avec lequel il peut interagir.") +
        ul("Le monde réel est largement masqué ou remplacé.", "L'utilisateur peut regarder autour de lui, se déplacer et manipuler des objets virtuels.", "Généralement utilisée avec un casque VR.") +
        ex("Visiter virtuellement un bâtiment non construit.", "Simuler une opération médicale.", "S'entraîner dans une usine dangereuse.")],
      ["Immersion",
        def("L'immersion désigne la capacité d'un système à solliciter les sens de l'utilisateur et à réduire sa perception de l'environnement extérieur.") +
        h("Les 3 niveaux d'immersion") +
        tbl(["Niveau", "Description", "Exemple"],
          ["Non immersif", "L'environnement réel reste visible", "Simulation 3D sur ordinateur"],
          ["Semi-immersif", "Une grande partie du champ visuel est occupée", "Projection panoramique"],
          ["Immersif", "Le système enveloppe fortement les perceptions", "Casque VR"]) +
        h("Facteurs qui influencent l'immersion") +
        ol("<b>Affichage :</b> qualité et lisibilité des images.", "<b>Champ visuel :</b> espace occupé par les images numériques.", "<b>Son :</b> sons cohérents avec la scène.",
           "<b>Réponse aux mouvements :</b> l'image suit les mouvements de la tête.", "<b>Fluidité :</b> absence de saccades et de retards.", "<b>Interaction :</b> possibilité d'agir sur l'environnement.") +
        keep("un retard important entre les mouvements de l'utilisateur et la réponse visuelle diminue la qualité de l'immersion.")],
      ["Présence",
        def("La présence est le sentiment subjectif de l'utilisateur d'être réellement dans l'environnement virtuel plutôt que de simplement regarder une image.") +
        p("<b>Exemple :</b> une personne porte un casque VR et voit un précipice virtuel. Même si elle sait qu'elle est dans une salle sécurisée, elle peut ressentir de la peur et hésiter à avancer.") +
        h("Différence entre immersion et présence") +
        tbl(["Immersion", "Présence"], ["Propriété du système", "Ressenti psychologique"], ["Dépend du dispositif", "Dépend de l'utilisateur"],
          ["Ce que le système permet", "Ce que la personne ressent"], ["Peut être similaire entre utilisateurs", "Peut varier entre utilisateurs"]) +
        exam("une immersion élevée peut favoriser la présence, mais ne la garantit pas.")],
      ["Interaction : action, réaction et feedback",
        p("L'interaction permet à l'utilisateur d'agir sur l'environnement virtuel et de recevoir une réponse du système.") +
        chain("Utilisateur", "Action", "Système", "Réponse / Feedback", "Utilisateur") +
        p("Le feedback (retour d'information) peut être :") +
        ul("<b>Visuel :</b> un bouton change de couleur.", "<b>Sonore :</b> un son confirme une action.", "<b>Tactile :</b> une vibration confirme une interaction.") +
        p("<b>Pourquoi la rapidité est-elle importante ?</b> Pour maintenir une interaction naturelle, cohérente et confortable.")],
      ["Réalité Augmentée (AR)",
        def("La Réalité Augmentée (<i>Augmented Reality</i>) enrichit la perception du monde réel en ajoutant des informations ou des éléments numériques à la scène réelle.") +
        ul("Le monde réel reste visible.", "Des objets 3D, textes, flèches et animations sont ajoutés.", "Les éléments numériques doivent être cohérents avec la scène réelle.") +
        ex("Visualiser un canapé virtuel dans son salon.", "Afficher des instructions sur une machine.", "Visualiser un organe en 3D dans une salle de classe.") +
        h("Cohérence et alignement spatial") + p("Les éléments numériques doivent :") +
        ul("Être positionnés au bon endroit.", "Avoir une taille et une orientation plausibles.", "Rester alignés lorsque l'utilisateur bouge.", "S'intégrer visuellement dans la scène réelle.")],
      ["Réalité Mixte (MR)",
        def("La Réalité Mixte (<i>Mixed Reality</i>) associe le monde réel et le monde virtuel avec une intégration spatiale et interactive plus forte.") +
        p("<b>Exemple :</b> une créature virtuelle marche sur une table réelle, suit sa surface et disparaît derrière un objet physique.") +
        p("La différence essentielle avec l'AR est le niveau d'intégration et d'interaction entre les objets réels et virtuels.")],
      ["Extended Reality (XR)",
        def("XR (<i>Extended Reality</i>), ou Réalité Étendue, est un terme générique qui regroupe la VR, l'AR et la MR.") +
        p("XR n'est pas nécessairement une quatrième technologie.") +
        h("Continuum réel–virtuel") + fig("continuum") +
        p("Plus on avance vers le virtuel, plus le contenu numérique occupe une place importante. C'est une aide à la lecture, pas une classification aux frontières absolues.")],
      ["Tableau comparatif VR / AR / MR",
        p("Tableau essentiel à mémoriser pour l'examen.") +
        tbl(["Critère", "VR", "AR", "MR"],
          ["Monde réel", "Masqué", "Visible", "Visible"],
          ["Contenu numérique", "Monde simulé", "Ajouté au réel", "Intégré au réel"],
          ["Immersion", "Souvent forte", "Variable", "Variable"],
          ["Interaction", "Objets virtuels", "Réel et numérique", "Interaction réel–virtuel poussée"],
          ["Équipement", "Casque VR", "Smartphone, tablette, lunettes", "Dispositif adapté"],
          ["Exemple", "Bâtiment virtuel", "Canapé virtuel dans un salon", "Créature virtuelle sur une table"]) +
        h("Comment choisir entre VR et AR ?") +
        p("La question principale : <b>l'utilisateur doit-il continuer à voir le monde réel ?</b>") +
        ul("<b>Non → VR :</b> simulation d'une usine dangereuse.", "<b>Oui → AR ou MR :</b> assistance à la maintenance d'une machine réelle.")],
      ["Domaines d'application",
        tbl(["Domaine", "Exemple", "Intérêt"],
          ["Industrie", "Assistance sur machine", "Sécurité et réduction des erreurs"], ["Formation", "Incendie simulé", "Apprendre sans risque"],
          ["Éducation", "Système solaire en 3D", "Visualisation"], ["Santé", "Simulation médicale", "Préparation"],
          ["Architecture", "Visite d'appartement", "Visualisation des espaces"], ["Jeux", "Monde interactif", "Engagement"],
          ["Patrimoine", "Reconstruction historique", "Accès aux lieux disparus"])]
    ],
    ideas: [
      ["VR", "Remplace largement le monde réel par un environnement numérique simulé."],
      ["AR", "Conserve le monde réel et l'enrichit avec des éléments numériques."],
      ["MR", "Associe réel et virtuel avec une intégration spatiale plus forte."],
      ["XR", "Terme générique regroupant VR, AR et MR."],
      ["Immersion", "Capacité du système à envelopper les perceptions."],
      ["Présence", "Sentiment subjectif d'être réellement dans la scène."],
      ["Interaction", "Action → traitement → réponse (feedback)."],
      ["Choix technologique", "Dépend du besoin utilisateur et de la place du monde réel."]
    ],
    trap: "« Image en 3D » ne veut pas dire VR. Une animation 3D préenregistrée sur un moniteur est un affichage 3D classique, pas de la XR.",
    test: [
      ["Une entreprise veut faire répéter sans danger une procédure dans une usine entièrement simulée. VR, AR ou MR ?", "VR : la procédure se déroule dans un environnement entièrement simulé, il n'est pas nécessaire de voir la vraie usine."],
      ["Deux personnes utilisent le même dispositif mais ne ressentent pas la même impression d'« être là ». Qu'est-ce qui varie ?", "Le sentiment de présence. Les propriétés d'immersion du dispositif restent les mêmes."],
      ["Pourquoi une réponse rapide est-elle importante quand on ouvre une porte virtuelle ?", "Pour maintenir la cohérence de l'interaction."],
      ["En une phrase, distinguez immersion et présence.", "L'immersion est la capacité du système à envelopper les perceptions ; la présence est le sentiment subjectif d'être réellement là."],
      ["Définissez XR et citez deux technologies qu'il englobe.", "Terme générique des réalités étendues, qui englobe notamment la VR et l'AR (et la MR)."],
      ["Un technicien doit voir la machine réelle tout en recevant des indications sur ses composants. VR ou AR ?", "AR : la machine doit rester visible, les instructions l'enrichissent et sont alignées avec les composants."]
    ] },

    /* ================= Chapitre 2 ================= */
    { ch: 2, sections: [
      ["La boucle XR : de l'utilisateur à l'image",
        p("Quand l'utilisateur tourne la tête, le système doit mesurer le mouvement et recalculer presque immédiatement ce qu'il doit voir.") +
        fig("boucle") +
        ol("<b>Utilisateur :</b> tourne la tête, avance, bouge une main, appuie sur un bouton.", "<b>Capteurs :</b> gyroscopes, accéléromètres et caméras fournissent des mesures.",
           "<b>Tracking :</b> combine les mesures pour estimer position et/ou orientation.", "<b>Application :</b> adapte le point de vue, les objets et les interactions.",
           "<b>Rendu :</b> le moteur graphique calcule les images.", "<b>Affichage et perception :</b> l'utilisateur voit le résultat puis continue de bouger.") +
        keep("une expérience XR réussie dépend d'une boucle cohérente et rapide.")],
      ["Casque autonome ou connecté",
        p("Un casque VR associe généralement des écrans, des lentilles, des capteurs, un système de suivi et une unité de traitement.") +
        tbl(["Critère", "Autonome", "Connecté à un PC"],
          ["Calcul", "Essentiellement embarqué", "En grande partie sur l'ordinateur"], ["Mobilité", "Bonne, sans PC permanent", "Selon câbles et connexion"],
          ["Installation", "Souvent plus légère", "PC et configuration plus exigeants"], ["Scènes très complexes", "Contraintes thermiques et énergétiques", "Potentiel GPU supérieur"],
          ["Contexte", "Formation dans plusieurs salles", "Simulation industrielle détaillée"])],
      ["Stéréoscopie et qualité de l'affichage",
        def("La stéréoscopie présente une image légèrement différente à chaque œil ; le cerveau utilise cette différence comme indice de profondeur.") +
        p("Des lentilles placées entre les écrans et les yeux permettent de voir nettement l'affichage à courte distance. La stéréoscopie n'explique pas à elle seule la présence.") +
        tbl(["Paramètre", "Définition", "Si insuffisant"],
          ["Résolution", "Nombre de pixels disponibles", "Texte illisible, pixellisation"], ["FOV (champ de vision)", "Étendue du monde visible", "Effet « tunnel »"],
          ["Rafraîchissement (Hz)", "Actualisations de l'écran par seconde", "Saccades"], ["Latence « motion-to-photon »", "Délai entre mouvement et réponse visuelle", "Décalage, gêne, cybersickness"]) +
        p("<b>Attention :</b> un écran à 90 Hz ne garantit pas que l'application calcule réellement 90 images par seconde.")],
      ["Les capteurs",
        tbl(["Capteur", "Ce qu'il mesure", "Rôle XR"],
          ["Gyroscope", "Vitesse de <b>rotation</b>", "Changements d'orientation"], ["Accéléromètre", "<b>Accélérations</b>, dont la gravité", "Mouvements et inclinaison"],
          ["Caméra", "Images du monde ou de l'utilisateur", "Suivre l'environnement, les mains, des repères"], ["Capteur de profondeur", "Distance, géométrie", "Comprendre l'espace et les surfaces"]) +
        keep("chaque capteur ne donne qu'une information partielle ; le système les combine pour estimer le mouvement.")],
      ["Position, orientation et pose",
        ul("<b>Position</b> = « où ? » : coordonnées X, Y, Z.", "<b>Orientation</b> = « dans quelle direction ? » : comment l'objet est tourné.", "<b>Pose = position + orientation.</b>") +
        exam("un suivi de pose ne signifie pas que chaque mouvement est connu sans erreur.")],
      ["3DoF et 6DoF",
        def("DoF (<i>Degrees of Freedom</i>) : les degrés de liberté, c'est-à-dire les types de mouvements que le système peut suivre.") +
        fig("dof") +
        tbl(["Mouvement", "3DoF", "6DoF"], ["Yaw : tourner à gauche / droite (« non »)", "Oui", "Oui"], ["Pitch : regarder en haut / bas (« oui »)", "Oui", "Oui"],
          ["Roll : incliner vers l'épaule", "Oui", "Oui"], ["Avancer / reculer", "Non", "Oui"], ["Se décaler ou se baisser", "Non", "Oui"]) +
        p("<b>Exemple :</b> dans un musée virtuel, 3DoF suffit pour contempler une statue ; pour s'en approcher et regarder derrière, il faut 6DoF.") +
        exam("se déplacer avec un joystick n'est pas du 6DoF : le déplacement commandé et le suivi physique sont deux notions différentes.")],
      ["Le tracking spatial",
        tbl(["Type", "Ce qui est suivi", "Usage"], ["Head tracking", "Pose du casque", "Mettre à jour le point de vue"], ["Controller tracking", "Pose d'un contrôleur", "Déplacer une main ou un outil virtuel"],
          ["Hand tracking", "Mains, parfois les doigts", "Pointer, pincer, saisir sans contrôleur"], ["Eye tracking", "Direction du regard", "Sélection ou rendu adapté au regard"]) +
        h("Inside-out et outside-in") +
        tbl(["Critère", "Inside-out", "Outside-in"], ["Capteurs", "Embarqués dans l'appareil", "Installés dans la pièce"], ["Déploiement", "Simple et mobile", "Fixe, à préparer et calibrer"],
          ["Limites", "Éclairage, textures peu distinctives, occultations", "Zone couverte, placement des stations, occultations"], ["Contexte", "Usage individuel, salles variées", "Espace instrumenté, suivi précis"]) +
        p("Certaines stations externes ne sont pas des caméras : elles émettent des signaux reçus par les appareils.")],
      ["Les contrôleurs",
        p("Un contrôleur fournit deux informations : sa <b>pose</b> et les <b>entrées</b> de l'utilisateur.") +
        ul("<b>Trigger</b> (index) : sélectionner ou activer.", "<b>Grip :</b> saisir un objet.", "<b>Joystick :</b> se déplacer, naviguer.", "<b>Boutons :</b> valider, ouvrir un menu.",
           "<b>Retour haptique :</b> vibration de confirmation, qui ne reproduit pas le toucher réel.") +
        chain("Approcher le contrôleur du tournevis", "Le tracking aligne la main virtuelle", "Actionner le grip", "L'application reconnaît la saisie", "Vibration de confirmation") +
        keep("le capteur donne la pose et l'état des boutons ; <b>c'est l'application qui décide de leur sens</b>.")],
      ["Les dispositifs de Réalité Augmentée",
        tbl(["Dispositif", "Ce que voit l'utilisateur", "Exemple"], ["Smartphone", "Monde filmé avec superposition", "Meuble virtuel dans une pièce"],
          ["Tablette", "Même principe, plus grand écran", "Maquette sur une table"], ["Lunettes / casque AR-MR", "Réel visible avec contenus intégrés", "Instructions de maintenance"]) +
        p("Pour que l'objet reste à sa place, l'application doit estimer le mouvement de l'appareil par rapport à l'environnement.")],
      ["L'architecture logicielle et OpenXR",
        fig("pile") +
        ul("<b>Matériel :</b> casque, capteurs, écrans, contrôleurs.", "<b>Runtime XR :</b> implémente l'interface de la plateforme (tracking, affichage).",
           "<b>API :</b> « langage commun » entre couches logicielles.", "<b>SDK :</b> boîte à outils (bibliothèques, exemples) ; pas forcément une couche d'exécution.",
           "<b>Moteur 3D</b> (Unity) : scènes, objets, caméras, rendu.", "<b>Application :</b> le scénario concret.") +
        def("OpenXR est un <b>standard ouvert</b> d'interface entre les applications et les runtimes XR compatibles.") +
        tbl(["Sans interface commune", "Avec OpenXR"], ["Une intégration par plateforme", "Une interface standard pour les fonctions communes"], ["Maintenance coûteuse", "Portabilité facilitée"]) +
        exam("OpenXR améliore l'interopérabilité mais ne la garantit pas : il faut toujours tester sur les appareils visés.")]
    ],
    ideas: [
      ["Boucle XR", "Capteurs → tracking → application → rendu → affichage."],
      ["Autonome / connecté", "Calcul embarqué ou réalisé par un PC."],
      ["Affichage", "Résolution, FOV, rafraîchissement et latence."],
      ["Capteurs", "Gyroscope, accéléromètre, caméra et profondeur se complètent."],
      ["Pose", "Position + orientation."],
      ["3DoF / 6DoF", "Rotations seules, ou rotations + translations."],
      ["Contrôleur", "Il transmet pose et boutons ; l'application décide."],
      ["OpenXR", "Interface standard entre application et runtime."]
    ],
    trap: "Se déplacer au joystick n'est pas du 6DoF. OpenXR n'est ni un capteur, ni un moteur, ni une garantie de compatibilité totale.",
    test: [
      ["Quelle différence entre position, orientation et pose ?", "La position dit où est l'objet, l'orientation comment il est tourné, la pose combine les deux."],
      ["Citez les trois rotations du 3DoF. Que faut-il ajouter pour obtenir le 6DoF ?", "Yaw, pitch, roll. Le 6DoF ajoute les translations selon trois axes."],
      ["Pourquoi affiche-t-on deux images légèrement différentes aux yeux ?", "La stéréoscopie crée une différence de point de vue, que le cerveau utilise comme indice de profondeur."],
      ["Différence entre fréquence de rafraîchissement et latence ?", "La fréquence (Hz) est le renouvellement de l'écran ; la latence est le délai entre le mouvement et la réponse visible."],
      ["Rôle respectif du gyroscope et des caméras ?", "Le gyroscope mesure les vitesses de rotation ; les caméras observent l'environnement pour le suivi."],
      ["Inside-out ou infrastructure externe : quelle différence ?", "En inside-out l'appareil porte ses capteurs ; sinon des stations ou caméras de la pièce participent au suivi."],
      ["Un étudiant voit des objets nets mais qui réagissent avec retard. Quel paramètre traiter en priorité ?", "La latence, avant la résolution."],
      ["À quoi servent le runtime XR et OpenXR ?", "Le runtime gère le dialogue avec la plateforme XR ; OpenXR définit l'interface standard entre applications et runtimes."]
    ] },

    /* ================= Chapitre 3 ================= */
    { ch: 3, sections: [
      ["Pourquoi un moteur 3D temps réel ?",
        def("Un moteur 3D temps réel fournit les mécanismes pour construire, afficher et faire évoluer un monde 3D interactif. L'image est recalculée continuellement pendant que l'utilisateur agit.") +
        tbl(["Moteur", "Atout", "Dans ce cours"], ["Unity", "Logique GameObject / Component, forte documentation, écosystème XR", "Enseigné"],
          ["Unreal Engine", "Rendu puissant, Blueprints", "Cité"], ["Godot", "Libre, open source, léger", "Cité"]) +
        fig("unity")],
      ["Les 6 zones de l'éditeur Unity",
        tbl(["Zone", "Rôle"], ["Hierarchy", "Liste des GameObjects de la scène et relations parent/enfant"], ["Scene", "Vue libre du développeur"], ["Game", "Ce que la caméra de l'application affiche"],
          ["Inspector", "Components de l'objet sélectionné"], ["Project", "Ressources du projet (Assets)"], ["Console", "Messages, avertissements, erreurs"]) +
        exam("Scene ≠ Game : Scene est le point de vue du développeur, Game celui de la caméra.")],
      ["GameObject et Component",
        def("Un <b>GameObject</b> est un conteneur ; les <b>Components</b> lui donnent ses propriétés et ses comportements.") +
        tbl(["Objet", "Components"], ["Cube", "Transform + Mesh Filter + Mesh Renderer + Box Collider"], ["Caméra", "Transform + Camera"],
          ["Lumière", "Transform + Light"], ["Balle physique", "Transform + Mesh Renderer + Sphere Collider + Rigidbody"])],
      ["Transform, coordonnées locales et globales",
        p("Tout GameObject possède un <b>Transform</b>, avec trois propriétés sur les axes X, Y, Z :") +
        ul("<b>Position :</b> où se trouve l'objet, par exemple (0, 1, 3).", "<b>Rotation :</b> son orientation.", "<b>Scale :</b> sa taille relative ; (1,1,1) est l'échelle normale.") +
        ul("<b>Locale :</b> par rapport au parent.", "<b>Globale :</b> par rapport au monde de la Scene.") +
        p("<b>Analogie :</b> dans un train, votre position par rapport au wagon est locale ; par rapport à la ville, elle est globale.")],
      ["Scene, Assets et Prefabs",
        ul("<b>Scene :</b> un espace contenant les GameObjects d'un environnement (menu, laboratoire, salle de formation).",
           "<b>Asset :</b> une ressource du projet (texture, matériau, modèle 3D, son, script, Scene).",
           "<b>Prefab :</b> un GameObject configuré, enregistré comme modèle réutilisable.") +
        p("<b>Exemple :</b> pour 20 chaises identiques, on configure un Prefab puis on crée des instances.")],
      ["Caméra, lumières, matériaux et textures",
        p("La <b>caméra</b> détermine ce que l'utilisateur voit ; en VR, sa pose est mise à jour par le tracking.") +
        tbl(["Lumière", "Comportement", "Comparable à"], ["Directional", "Rayons parallèles", "Le soleil"], ["Point", "Autour d'un point", "Une ampoule"], ["Spot", "Dans un cône", "Un projecteur"]) +
        ul("<b>Material :</b> apparence d'une surface (couleur, rendu).", "<b>Texture :</b> image appliquée à la surface via un matériau.")],
      ["La physique : Collider, Rigidbody, Trigger",
        tbl(["Élément", "Rôle"], ["Collider", "Forme utilisée pour détecter les contacts"], ["Rigidbody", "Corps dynamique : gravité, masse, vitesse, forces"], ["Trigger", "Détecte un passage sans bloquer"]) +
        p("<b>Exemple :</b> balle = Sphere Collider + Rigidbody (Use Gravity) ; sol = Collider. La balle tombe puis rencontre le sol.")],
      ["C# : le strict minimum",
        p("Un script qui hérite de <b>MonoBehaviour</b> devient un Component attaché à un GameObject.") +
        ul("<b>Start() :</b> exécutée une fois au début (initialisation).", "<b>Update() :</b> exécutée à chaque image (comportement continu).", "<b>Time.deltaTime :</b> rend le mouvement indépendant du nombre d'images par seconde.") +
        code("public class RotationSimple : MonoBehaviour\n{\n    public float vitesse = 30f;\n    void Update()\n    {\n        transform.Rotate(0f, vitesse * Time.deltaTime, 0f);\n    }\n}") +
        code("public class ReglerLumiere : MonoBehaviour\n{\n    public Light lampe;\n    void Start() { lampe.intensity = 3f; }\n}")],
      ["Passer à la XR : les briques à distinguer",
        tbl(["Élément", "Rôle", "Question à laquelle il répond"],
          ["XR Plug-in Management", "Configuration XR du projet", "Quel fournisseur XR initialiser ?"],
          ["OpenXR", "Interface standardisée avec le runtime", "Comment éviter une logique propre à chaque casque ?"],
          ["XR Interaction Toolkit", "Interactions de haut niveau", "Comment sélectionner, saisir, se déplacer ?"],
          ["XR Origin", "Repère reliant le tracking à la Scene", "Où est l'utilisateur dans la Scene ?"]) +
        chain("Utilisateur", "Casque / contrôleurs ou simulateur", "OpenXR", "Unity", "XR Origin", "Scene → rendu") +
        p("OpenXR ne remplace pas Unity : Unity continue de gérer la Scene, le rendu, la physique et les scripts.")],
      ["XR Origin, caméra XR et contrôleurs",
        ul("Le XR Origin contient la caméra (la tête) et les contrôleurs.", "Déplacer le XR Origin revient à déplacer tout l'utilisateur.",
           "La caméra enfant reçoit les mouvements de tête du tracking ou de la simulation.")],
      ["Travailler sans casque",
        tbl(["Le simulateur permet", "Il ne reproduit pas fidèlement"], ["Tester la structure XR Origin", "La présence"], ["Simuler tête et contrôleurs au clavier/souris", "Le confort et la cybersickness"],
          ["Vérifier la logique des interactions", "La qualité du tracking"], ["Déboguer avant déploiement", "Le champ de vision, la stéréoscopie et les performances réelles"])]
    ],
    ideas: [
      ["Unity", "Un moteur 3D temps réel."],
      ["Scene", "Elle contient des GameObjects."],
      ["Components", "Ils donnent leurs capacités aux GameObjects."],
      ["Transform", "Position, rotation, échelle."],
      ["Physique", "Collider (contact), Rigidbody (dynamique)."],
      ["Scripts", "Un MonoBehaviour ajoute un comportement."],
      ["OpenXR + XR Origin", "Ils relient la scène à l'utilisateur XR."]
    ],
    trap: "Collider ≠ Rigidbody : le Collider détecte les contacts, le Rigidbody soumet l'objet à la physique.",
    test: [
      ["Ball possède Transform, Mesh Renderer, Sphere Collider, Rigidbody. Quel Component fixe sa position, la rend visible, définit son contact, la fait tomber ?", "Transform ; Mesh Renderer ; Sphere Collider ; Rigidbody."],
      ["Si on retire le Rigidbody en gardant le Collider ?", "La balle garde une zone de collision mais n'est plus un corps dynamique soumis à la physique."],
      ["Pourquoi la caméra est-elle placée sous le XR Origin ?", "Elle représente la tête dans le repère de l'utilisateur."],
      ["Quel objet déplacer pour avancer tout l'utilisateur de deux mètres ?", "Le XR Origin."],
      ["Régler une lampe une seule fois, puis faire tourner un objet en continu : Start() ou Update() ?", "Start() pour le réglage unique ; Update() pour la rotation continue."],
      ["Pourquoi utiliser Time.deltaTime ?", "Pour que le mouvement dépende moins du nombre d'images par seconde."]
    ] },

    /* ================= Chapitre 4 ================= */
    { ch: 4, sections: [
      ["La boucle d'interaction",
        p("Une scène visible n'est pas forcément interactive. L'interaction est une relation compréhensible entre l'utilisateur et le monde numérique.") +
        fig("interaction") +
        ul("<b>Réponse :</b> la modification réellement produite (la pièce est saisie).", "<b>Feedback :</b> l'information qui la rend compréhensible (contour, son, mouvement).") +
        keep("une action qui fonctionne sans aucun retour perceptible n'est pas une bonne interaction.")],
      ["Interaction directe et indirecte",
        tbl(["Critère", "Direct Interaction", "Ray Interaction"], ["Cible", "À portée de la main", "À distance ou sur un panneau"], ["Image mentale", "« Je touche / je prends »", "« Je vise / je choisis »"],
          ["Exemple", "Saisir une pièce sur la table", "Sélectionner la machine au fond"], ["Atout", "Geste intuitif et spatial", "Accès rapide aux éléments éloignés"],
          ["Difficulté", "Atteindre précisément l'objet", "Viser de petites cibles, ambiguïtés"], ["Composant Unity", "XR Direct Interactor", "XR Ray Interactor"]) +
        p("Les deux sont complémentaires : rayon pour sélectionner la machine, main pour démonter la pièce.")],
      ["Hover, Select, Activate",
        fig("events") +
        tbl(["Événement", "Question", "Exemple"], ["Hover (survol)", "« Puis-je agir ici ? »", "Le bouton s'éclaire, rien n'est validé"], ["Select (sélection)", "« Je choisis cet objet »", "Saisir le tournevis"], ["Activate (activation)", "« J'utilise ce qui est sélectionné »", "Déclencher sa fonction"]) +
        exam("Activate n'est pas <code>GameObject.SetActive</code>. Un bouton UI peut utiliser <code>Button.onClick</code> sans passer par Activate.")],
      ["Le cycle Grab",
        chain("Détection", "Saisie (Select)", "Suivi position / rotation", "Libération") +
        ul("<b>XR Grab Interactable :</b> apporte la prise, le suivi et les événements.", "<b>Attach Transform :</b> repère d'attachement pendant la saisie.",
           "<b>Collider</b> et <b>Rigidbody :</b> contacts et physique.", "Suivi direct : réponse immédiate ; suivi par vitesse : plus physique, mais retard ou oscillations possibles.") +
        exam("un Mesh Renderer + un Collider ne suffisent pas à rendre un objet saisissable en XR.")],
      ["XR Interaction Toolkit (XRI)",
        ul("<b>Interactor :</b> ce qui agit (rayon, main).", "<b>Interactable :</b> ce qui réagit (cube, surface de téléportation).", "<b>XR Interaction Manager :</b> coordonne les deux.",
           "<b>Input Actions :</b> fournissent les commandes.", "<b>XR Origin :</b> situe le joueur, la caméra et les contrôleurs.") +
        tbl(["Besoin", "Composant"], ["Pointer à distance", "XR Ray Interactor"], ["Prendre un objet proche", "XR Direct Interactor"], ["Rendre un cube saisissable", "XR Grab Interactable"],
          ["Relier main et objet", "XR Interaction Manager"], ["Changer de lieu", "Teleportation Provider + destination"], ["Cliquer sur un panneau", "Canvas World Space + système XR UI"], ["Confirmer l'action", "UnityEvents, affordances, Audio Source"]) +
        p("<b>Attention :</b> les Layer Masks physiques de Unity (collisions, raycasts) et les <i>Interaction Layer Masks</i> de XRI (paires autorisées) sont différents.")],
      ["Ray Interactor et Direct Interactor",
        chain("Orientation du contrôleur", "Rayon", "Détection", "Hover", "Select", "Réponse") +
        ul("<b>Mauvaise cible détectée :</b> vérifier obstacle, Collider disproportionné, masques, élément UI.", "Un rayon invisible peut quand même détecter : visualisation et détection sont distinctes.",
           "<b>Direct Interactor :</b> utilise en général un Collider réglé en <b>Trigger</b> autour de la main ; sans lui, il peut ne rien détecter.", "Si rayon et main visent le même objet, définir des priorités.")],
      ["La locomotion",
        def("La locomotion regroupe les mécanismes qui déplacent ou réorientent l'utilisateur, en transformant le <b>XR Origin</b>.") +
        tbl(["Technique", "Intérêt", "Limite", "Situation conseillée"], ["Continuous Move", "Continuité du parcours", "Conflit sensoriel", "Exploration, si l'utilisateur le tolère"],
          ["Téléportation", "Rapide, souvent confortable", "Rupture spatiale", "Visiter plusieurs postes"], ["Snap Turn", "Rotation par pas, prévisible", "Moins naturelle", "Première expérience VR"],
          ["Smooth Turn", "Rotation progressive", "Inconfort possible", "Utilisateur expérimenté"]) +
        p("<b>Cybersickness :</b> nausée, fatigue, vertige, inconfort.") +
        p("<b>Téléportation dans XRI 3.x :</b> Teleportation Provider (demande) → Locomotion Mediator (coordonne) → XR Body Transformer (applique). Les destinations sont les Teleportation Area / Anchor.")],
      ["Les interfaces immersives",
        def("Un Canvas en mode <b>World Space</b> est un panneau placé, orienté et dimensionné dans la scène comme un GameObject.") +
        p("Pour qu'un bouton soit actionnable par un contrôleur XR, il faut :") +
        ul("un <b>Tracked Device Graphic Raycaster</b> sur le Canvas ;", "un <b>EventSystem</b> avec <b>XR UI Input Module</b> ;", "un <b>XR Ray Interactor</b> autorisant les interactions UI.") +
        p("<b>Bonne pratique :</b> une information principale, deux ou trois actions, un retour d'état. Éviter petits caractères, faibles contrastes, panneaux trop près.")],
      ["Le feedback",
        ul("<b>Visuel :</b> surbrillance, voyant vert.", "<b>Sonore :</b> clic, tonalité d'erreur.", "<b>Haptique :</b> vibration (ne recrée ni le poids ni la texture).") +
        tbl(["Action", "Feedback utile", "À éviter"], ["Rayon sur une cible", "Surbrillance discrète, réticule", "Clignotement agressif"], ["Pièce saisie", "Suivi immédiat, son discret", "Aucun changement, retard"],
          ["Bouton activé", "Changement d'état + confirmation", "Confirmation invisible"], ["Téléportation", "Repère de destination lisible", "Même repère pour zone interdite"], ["Échec", "Message court avec la raison", "Silence, erreur incompréhensible"]) +
        keep("un bon feedback n'est pas forcément multimodal : il informe sans surcharger.")],
      ["Gaze, eye tracking, hand tracking",
        ul("<b>Head-gaze :</b> direction estimée par l'orientation de la tête.", "<b>Eye tracking :</b> direction du regard mesurée par des capteurs.",
           "<b>Hand tracking :</b> pose des mains et gestes ; sans accessoire, mais occultations possibles.", "<b>Contrôleurs :</b> commandes plus déterministes et retour haptique.")],
      ["Les 5 règles d'une interaction cohérente",
        ol("<b>Partir de la tâche</b>, puis choisir le composant.", "<b>Garder une logique stable</b> des commandes.", "<b>Montrer ce qui est possible</b> (survol, point d'impact).",
           "<b>Préserver le confort.</b>", "<b>Tester au-delà du succès technique :</b> précision, compréhension, erreurs, confort.")]
    ],
    ideas: [
      ["Boucle", "Perception → intention → action → réponse → feedback."],
      ["Direct / Ray", "Action proche ou pointage à distance."],
      ["Hover / Select / Activate", "Viser, choisir, utiliser."],
      ["Interaction Manager", "Coordonne Interactors et Interactables."],
      ["Locomotion", "Elle transforme le XR Origin et pose la question du confort."],
      ["Interface", "Canvas World Space + système XR UI."],
      ["Feedback", "Immédiat, proportionné, cohérent."]
    ],
    trap: "Un objet visible avec un Collider n'est pas pour autant saisissable : il lui faut les composants d'interaction.",
    test: [
      ["Une pièce est sur la table, à portée de main. Quel mécanisme choisir ?", "XR Direct Interactor."],
      ["Un rayon touche un bouton sans l'avoir choisi. Quel événement ?", "Hover."],
      ["Quel composant coordonne Interactors et Interactables ?", "XR Interaction Manager."],
      ["Distinguez réponse du système et feedback.", "La réponse est la conséquence réelle de la commande ; le feedback est l'information perceptible qui la confirme."],
      ["Distinguez téléportation et mouvement continu.", "Le mouvement continu déplace progressivement ; la téléportation amène à la destination sans montrer le trajet."],
      ["(a) sélectionner une machine à 4 m, (b) prendre une clé, (c) atteindre le poste suivant, (d) confirmer sur un panneau : quelles techniques ?", "(a) Ray Interactor + surbrillance ; (b) Direct Interactor + Grab Interactable ; (c) Teleportation Area/Anchor + indicateur ; (d) Canvas World Space + Button.onClick + voyant."]
    ] },

    /* ================= Chapitre 5 ================= */
    { ch: 5, sections: [
      ["Pourquoi combiner Vision et VR ?",
        p("<b>Exemple fil rouge :</b> un geste devant une caméra ouvre une porte virtuelle.") +
        p("La Vision permet d'exploiter gestes, postures, objets ou mouvements réels. Un programme externe n'est pas toujours nécessaire : beaucoup de casques suivent déjà la tête et les mains, et un bouton reste parfois plus simple et robuste.") +
        keep("<b>la Vision observe et interprète ; Unity décide et agit.</b> L'intégration doit répondre à un besoin précis.")],
      ["L'architecture Vision–VR",
        fig("vision") +
        tbl(["Élément", "Responsabilité", "Exemple"], ["Caméra", "Acquérir", "Image de la main"], ["Vision", "Interpréter", "Geste classé OPEN"], ["Résultat", "Représenter", "gesture = OPEN, confidence = 0.92"],
          ["Communication", "Transmettre", "Message vers Unity"], ["Unity", "Décider", "Vérifier la commande"], ["Porte virtuelle", "Agir", "Faire pivoter le panneau"], ["Feedback", "Informer", "Indicateur vert"]) +
        p("La Vision peut être en Python et Unity en C#, à condition de définir un <b>contrat d'échange</b> (champs, valeurs, règles).")],
      ["Les informations produites par la Vision",
        p("Une <b>image brute</b> n'est que des pixels : ce n'est pas une instruction. La Vision en tire des données interprétées.") +
        tbl(["Résultat", "Exemple", "Signification", "Usage Unity"], ["Classe", "object = tool", "Catégorie détectée", "Afficher une consigne"], ["Geste", "gesture = OPEN", "Étiquette reconnue", "Ouvrir une porte"],
          ["Position 2D", "hand_x = 0.65", "Position dans l'image", "Déplacer un curseur"], ["Pose", "Points articulaires", "Configuration estimée", "Animer un avatar"],
          ["Confiance", "confidence = 0.92", "Score du système", "Filtrer une commande"], ["Boîte englobante", "x, y, w, h", "Région dans l'image", "Localiser un objet"]) +
        exam("0.92 n'est pas automatiquement « 92 % de chances d'avoir raison » ; il n'existe pas de seuil universel. Une boîte englobante ne donne pas une position 3D.")],
      ["De la donnée à l'interaction",
        chain("Donnée : OPEN", "Condition", "Appel de Ouvrir()", "Mouvement de la porte", "Feedback") +
        code("public void TraiterCommande(string commande)\n{\n    if (commande == \"OPEN\") porte.Ouvrir();\n    else if (commande == \"CLOSE\") porte.Fermer();\n}") +
        p("Trois responsabilités séparées : une <b>source</b> de résultats, un <b>récepteur</b> qui interprète, un <b>contrôleur de porte</b> qui anime.") +
        p("<b>Attention :</b> « commande acceptée » ne veut pas dire « action terminée ».")],
      ["Communiquer avec Unity",
        tbl(["Solution", "Complexité", "Avantage", "Limite"], ["Fichier local", "Faible", "Simple à tester", "Fraîcheur et accès à gérer"], ["JSON", "Faible à moyenne", "Données structurées et lisibles", "Nécessite un transport"],
          ["API HTTP", "Moyenne", "Interface explicite", "Délais, configuration réseau"], ["Socket / flux", "Moyenne à élevée", "Données répétées, réactivité", "Connexions et défaillances"]) +
        code("{\n  \"gesture\": \"OPEN\",\n  \"confidence\": 0.92,\n  \"timestamp_ms\": 1250\n}") +
        exam("JSON est un <b>format</b>, pas un moyen de transport.")],
      ["Coordonnées et synchronisation",
        ul("Une position image est en <b>2D</b> (pixels ou 0 à 1) ; Unity travaille en <b>3D</b>.", "Deux nombres ne suffisent pas à retrouver la profondeur : il faut une règle de correspondance.",
           "<b>Exemple :</b> une main de 0 à 1 commande un curseur de −2 à +2 unités.", "Vision et rendu ont des rythmes différents (par exemple 20 résultats/s contre 60 images/s).") +
        p("Une commande ponctuelle s'accepte une fois ; une position continue doit être mise à jour régulièrement.")],
      ["La fiabilité",
        tbl(["Problème", "Conséquence", "Réponse"], ["Aucune donnée", "Pas de commande", "Conserver l'état, signaler"], ["Confiance faible", "Faux déclenchement", "Ignorer"],
          ["Commande répétée", "Traitement inutile", "Ne pas relancer"], ["OPEN / CLOSE alternants", "Porte instable", "Stabiliser avant de changer"], ["Donnée ancienne", "Action inadaptée", "Vérifier l'horodatage"], ["Canal interrompu", "Perte d'information", "Mode dégradé + retour explicite"]) +
        p("Cette démonstration n'est pas une stratégie de sécurité industrielle.")],
      ["Le scénario complet et les applications",
        ol("L'utilisateur fait un geste.", "La caméra acquiert l'image.", "La Vision attribue l'étiquette OPEN.", "Le résultat est transmis.", "Unity reçoit les données.", "La logique vérifie et appelle Ouvrir().", "La porte tourne progressivement.", "Un feedback informe l'utilisateur.") +
        tbl(["Domaine", "Donnée", "Action dans Unity"], ["Formation industrielle", "Geste ou posture", "Activer un mécanisme ou une instruction"], ["Santé, rééducation", "Mouvement estimé", "Retour visuel, adapter l'exercice"],
          ["Éducation", "Geste ou position de main", "Sélectionner, déplacer un objet"], ["Simulation professionnelle", "Pose estimée", "Animer un avatar, signaler un état"]) +
        keep("observer → interpréter → communiquer → décider → agir → informer.")]
    ],
    ideas: [
      ["Rôles", "La Vision interprète, Unity décide et agit."],
      ["Donnée", "Une étiquette de geste n'est pas une action."],
      ["Architecture", "Acquisition, reconnaissance, communication, décision, comportement."],
      ["Résultats", "Gestes, positions, poses, classes, scores, boîtes."],
      ["Transport", "Ne pas confondre format et mécanisme."],
      ["Fiabilité", "Penser coordonnées, synchronisation, données douteuses."],
      ["Simulation", "Elle valide la logique, pas le suivi ni le confort réels."]
    ],
    trap: "La Vision n'ouvre jamais la porte elle-même : elle fournit un résultat, que Unity interprète.",
    test: [
      ["Quel est le rôle principal du système de Vision ?", "Interpréter les observations et fournir des résultats exploitables."],
      ["Qui transforme OPEN en ouverture de porte ?", "La logique Unity, qui interprète la commande et appelle un comportement."],
      ["Quel résultat peut être transmis à Unity ?", "Par exemple un geste reconnu et un score de confiance, sans image brute."],
      ["Qu'est-ce qu'une donnée interprétée ?", "Une information issue de l'analyse d'une observation visuelle, par exemple gesture = \"OPEN\"."],
      ["Caméra → [A] → gesture = OPEN → [B] → [C] → porte ouverte. Complétez.", "A : système de Vision ; B : transmission et réception par Unity ; C : interprétation et déclenchement du comportement."]
    ] }
  ];
})();

// Rendu d'un résumé (site et resume.html). prefix évite les ancres en double dans le PDF.
function renderResume(r, open = false) {
  const ch = CHAPTERS.find(c => c.id === r.ch);
  return `<h2>Résumé — Chapitre ${ch.id} : ${ch.title}</h2>
  <p class="source">Fiche de révision — Master IA | Basée sur le cours du Pr. Mohammed AIT DAOUD</p>` +
    r.sections.map(([title, body], i) => `<section id="s${r.ch}-${i + 1}"><h3><span class="num">${i + 1}</span> ${title}</h3>${body}</section>`).join("") +
    `<h3 class="big">Les ${r.ideas.length} idées essentielles à mémoriser</h3>
    <ol class="ideas">${r.ideas.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join("")}</ol>
    <p class="trap"><b>Piège à éviter :</b> ${r.trap}</p>
    <h3 class="big">Mini-test pour vérifier tes connaissances</h3>
    ${r.test.map(([q, a], i) => `<details class="qa"${open ? " open" : ""}><summary>${i + 1}. ${q}</summary><p>${a}</p></details>`).join("")}`;
}
