// Contenu de révision (source unique du site et du PDF).
// QCM : la PREMIÈRE option est la bonne ; les options sont mélangées à l'affichage.
const CHAPTERS = [
  { id: 1, title: "Fondamentaux VR / AR / MR / XR", short: "Fondamentaux" },
  { id: 2, title: "Technologies, équipements et tracking", short: "Matériel & tracking" },
  { id: 3, title: "Unity et environnements immersifs", short: "Unity" },
  { id: 4, title: "Interactions et interfaces immersives", short: "Interactions" },
  { id: 5, title: "Vision par ordinateur + VR", short: "Vision + VR" }
];

const FICHES = [
  { ch: 1, sections: [
    { h: "Les 4 définitions", table: [["Terme","À retenir","Exemple"],
      ["VR","Environnement numérique simulé que l'on explore ; le réel est largement masqué","Visiter un bâtiment non construit"],
      ["AR","Le réel reste la base, enrichi d'éléments numériques cohérents","Tester un canapé dans son salon"],
      ["MR","Intégration spatiale et interactive plus forte entre réel et virtuel","Créature qui marche sur une vraie table et se cache derrière un objet"],
      ["XR","Terme générique qui regroupe VR, AR, MR (pas une 4e technologie)","—"]] },
    { visual: "continuum" },
    { h: "Immersion ≠ Présence ≠ Interaction", list: [
      "<b>Immersion</b> : propriété du <b>système</b> (affichage, champ visuel, son, suivi, fluidité, interaction). « Que permet le dispositif ? »",
      "<b>Présence</b> : <b>ressenti psychologique</b> d'« être là » (précipice virtuel). Varie d'une personne à l'autre. « Que ressent la personne ? »",
      "<b>Interaction</b> : Action → Système → Réponse/feedback (visuel, sonore, tactile). La réponse doit être rapide et stable.",
      "Une forte immersion <b>favorise</b> la présence sans la <b>garantir</b>.",
      "3 niveaux : <b>non immersif</b> (écran PC), <b>semi-immersif</b> (grand mur / projection), <b>immersif</b> (casque VR)."] },
    { h: "Choisir et appliquer", list: [
      "Question clé : faut-il continuer à voir le réel ? <b>Non → VR</b> ; <b>Oui → AR</b> (ou MR selon le degré d'intégration).",
      "7 domaines : industrie, formation, éducation, santé, architecture, jeux, patrimoine & culture.",
      "AR crédible = objet posé sur le sol, taille et orientation plausibles, stable quand on bouge."] }
  ], trap: "« Image en 3D » ne veut pas dire VR. Une animation 3D préenregistrée sur un moniteur = affichage 3D classique, pas de XR." },

  { ch: 2, sections: [
    { h: "La boucle XR", visual: "boucle" },
    { h: "Casque autonome vs connecté", table: [["","Autonome","Connecté PC"],
      ["Calcul","Embarqué","Surtout sur l'ordinateur"],["Mobilité","Bonne","Dépend du câble / connexion"],
      ["Scènes complexes","Limitées (thermique, énergie)","Potentiel GPU supérieur"],["Usage","Formation dans plusieurs salles","Simulation industrielle détaillée"]] },
    { h: "Affichage (stéréoscopie = une image par œil → profondeur)", table: [["Paramètre","Définition","Si insuffisant"],
      ["Résolution","Nombre de pixels","Texte illisible, pixellisation"],["FOV","Étendue visible","Effet tunnel"],
      ["Rafraîchissement (Hz)","Actualisations par seconde","Saccades"],["Latence « motion-to-photon »","Délai mouvement → image","Gêne, cybersickness"]] },
    { h: "Capteurs", table: [["Capteur","Mesure"],["Gyroscope","Vitesse de <b>rotation</b>"],["Accéléromètre","<b>Accélérations</b>, dont la gravité"],["Caméra","Images (environnement, mains)"],["Capteur de profondeur","Distances / géométrie"]] },
    { h: "Pose, 3DoF, 6DoF", visual: "dof", list: [
      "<b>Position</b> (X,Y,Z) = « où ? » ; <b>Orientation</b> = « dans quelle direction ? » ; <b>Pose = position + orientation</b>.",
      "<b>3DoF</b> = 3 rotations : yaw (« non »), pitch (« oui »), roll (incliner vers l'épaule).",
      "<b>6DoF</b> = 3 rotations + 3 translations (avancer, se décaler, se baisser)."] },
    { h: "Tracking", list: [
      "Head / controller / hand / eye tracking.",
      "<b>Inside-out</b> : capteurs <b>sur l'appareil</b> ; mobile et simple ; sensible à l'éclairage, aux textures, aux occultations.",
      "<b>Outside-in</b> : caméras / stations / balises <b>dans la pièce</b> ; précis ; fixe, à calibrer, zone limitée."] },
    { h: "Contrôleurs", list: [
      "<b>Trigger</b> (index) : sélectionner / activer ; <b>Grip</b> : saisir ; <b>Joystick</b> : naviguer ; <b>Haptique</b> : vibration de confirmation.",
      "Le capteur donne la pose et l'état des boutons ; <b>l'application décide du sens</b>."] },
    { h: "Pile logicielle", visual: "pile", list: [
      "<b>Runtime XR</b> : implémente l'interface de la plateforme (tracking, affichage). <b>API</b> : langage commun. <b>SDK</b> : boîte à outils (pas forcément une couche d'exécution).",
      "<b>OpenXR</b> : <b>standard ouvert</b> d'interface entre applications et runtimes. Améliore la portabilité sans la garantir."] }
  ], trap: "Se déplacer au joystick n'est pas du 6DoF. OpenXR n'est ni un capteur, ni un moteur, ni une garantie de compatibilité totale." },

  { ch: 3, sections: [
    { h: "Modèle mental", visual: "unity" },
    { h: "6 zones de l'éditeur", table: [["Zone","Rôle"],["Hierarchy","GameObjects de la scène (parent/enfant)"],["Scene","Vue libre du développeur"],["Game","Ce que voit la caméra de l'application"],["Inspector","Components de l'objet sélectionné"],["Project","Ressources (Assets)"],["Console","Messages, warnings, erreurs"]] },
    { h: "Notions centrales", list: [
      "<b>GameObject</b> = conteneur ; <b>Components</b> = propriétés et comportements.",
      "<b>Transform</b> (obligatoire) = Position, Rotation, Scale (échelle normale (1,1,1)).",
      "<b>Locale</b> = par rapport au parent ; <b>globale</b> = par rapport au monde.",
      "<b>Asset</b> = ressource ; <b>Prefab</b> = GameObject configuré réutilisable.",
      "Lumières : <b>Directional</b> (soleil), <b>Point</b> (ampoule), <b>Spot</b> (cône). <b>Material</b> = apparence ; <b>Texture</b> = image appliquée via un matériau."] },
    { h: "Physique", list: [
      "<b>Collider</b> : forme de contact. <b>Rigidbody</b> : corps dynamique (gravité, masse, forces). <b>Trigger</b> : détecte un passage sans bloquer.",
      "Balle qui tombe : Sphere Collider + Rigidbody (Use Gravity) ; sol : Collider."] },
    { h: "C# minimal", code: "public class RotationSimple : MonoBehaviour {\n  public float vitesse = 30f;\n  void Update() {\n    transform.Rotate(0f, vitesse * Time.deltaTime, 0f);\n  }\n}", list: [
      "<b>Start()</b> : une fois au début. <b>Update()</b> : à chaque frame. <b>Time.deltaTime</b> : mouvement indépendant du nombre d'images par seconde."] },
    { h: "Les briques XR (très probable à l'examen)", table: [["Élément","Rôle"],["XR Plug-in Management","Configurer le fournisseur XR du projet"],["OpenXR","Interface standard avec le runtime"],["XR Interaction Toolkit","Interactions de haut niveau (sélection, saisie, locomotion)"],["XR Origin","Repère qui relie l'espace de tracking à la Scene ; le déplacer = déplacer l'utilisateur"]] }
  ], trap: "Le simulateur permet de tester la logique, mais PAS la présence, le confort, la qualité du tracking, le FOV, la stéréoscopie ni les performances réelles." },

  { ch: 4, sections: [
    { h: "Boucle d'interaction", visual: "interaction", list: ["<b>Réponse</b> = changement réellement produit ; <b>Feedback</b> = information qui le fait comprendre."] },
    { h: "Direct vs Ray", table: [["","Direct","Ray"],["Cible","À portée de main","Distante / panneau"],["Image mentale","« Je prends »","« Je vise »"],["Composant","XR Direct Interactor","XR Ray Interactor"],["Difficulté","Atteindre l'objet","Viser une petite cible"]] },
    { h: "Hover → Select → Activate", visual: "events", list: [
      "<b>Hover</b> : « puis-je agir ici ? » ; <b>Select</b> : « je choisis » (début de saisie) ; <b>Activate</b> : « j'utilise ».",
      "Activate ≠ GameObject.SetActive. Cycle Grab : détection → saisie → suivi → libération. <b>Attach Transform</b> = repère d'attache."] },
    { h: "XR Interaction Toolkit : qui fait quoi", table: [["Besoin","Composant"],["Qui cherche à agir","Interactor (Ray, Direct)"],["Objet qui réagit","Interactable"],["Coordonner les deux","XR Interaction Manager"],["Objet saisissable","XR Grab Interactable"],["Téléportation","Teleportation Provider + Area / Anchor"],["Clic sur un panneau","Canvas World Space + Tracked Device Graphic Raycaster + XR UI Input Module"]] },
    { h: "Locomotion", table: [["Technique","+","−"],["Continuous Move","Continuité","Conflit sensoriel"],["Teleportation","Confortable, rapide","Rupture spatiale"],["Snap Turn","Par pas (ex. 30°), toléré","Moins naturel"],["Smooth Turn","Progressif","Inconfort possible"]],
      list: ["XRI 3.x : Teleportation Provider (demande) → Locomotion Mediator (coordonne) → XR Body Transformer (applique au XR Origin).","<b>Cybersickness</b> : nausée, fatigue, vertige liés aux conflits sensoriels."] },
    { h: "Interfaces, gaze, mains, 5 règles", list: [
      "Interface VR = Canvas <b>World Space</b> ; lisible, peu d'infos, 2 ou 3 actions.",
      "<b>Head-gaze</b> = orientation de la tête ; <b>eye tracking</b> = direction réelle des yeux. <b>Hand tracking</b> : naturel mais occlusions et pas d'haptique.",
      "Règles : partir de la tâche, logique stable, montrer ce qui est possible, préserver le confort, tester au-delà du succès technique.",
      "Deux filtres différents : Layer / Layer Mask (physique) et Interaction Layer Mask (XRI)."] }
  ], trap: "Mesh Renderer + Collider ne rendent PAS un objet saisissable : il faut les composants d'interaction (XR Grab Interactable)." },

  { ch: 5, sections: [
    { h: "Architecture Vision → VR", visual: "vision", list: ["<b>La Vision observe et interprète ; Unity décide et agit.</b>"] },
    { h: "Données produites", table: [["Type","Exemple","Utilisation"],["Classe","object = tool","Afficher une consigne"],["Geste","gesture = OPEN","Ouvrir une porte"],["Position 2D","hand_x = 0.65","Déplacer un curseur"],["Pose","points articulaires","Animer un avatar"],["Confiance","confidence = 0.92","Filtrer (pas forcément une probabilité)"],["Bounding box","x, y, w, h","Localiser (pas de 3D à elle seule)"]] },
    { h: "Communication", code: "{ \"gesture\": \"OPEN\", \"confidence\": 0.92, \"timestamp_ms\": 1250 }", table: [["Solution","Avantage","Limite"],["Fichier local","Simple","Fraîcheur, accès concurrents"],["JSON (format)","Structuré, lisible","Il faut un transport"],["API HTTP","Interface explicite","Délais réseau"],["Socket / flux","Réactif, données répétées","Connexions, défaillances"]] },
    { h: "Coordonnées, synchro, fiabilité", table: [["Problème","Réponse"],["Aucune donnée","Conserver l'état"],["Confiance faible","Ignorer"],["Commande répétée","Ne pas relancer"],["OPEN/CLOSE alternants","Stabiliser avant de changer"],["Donnée ancienne","Vérifier l'horodatage"],["Canal interrompu","Mode dégradé + retour"]],
      list: ["2D (image) → 3D (Unity) demande une règle de correspondance : la profondeur est inconnue.","Vision (ex. 20 résultats/s) et rendu (ex. 60 images/s) n'ont pas le même rythme."] }
  ], trap: "JSON est un format, pas un moyen de transport. La Vision n'ouvre jamais la porte : c'est la logique Unity. Dans le TP, la source est simulée (pas de réseau)." }
];

const q = (ch, text, options, why) => ({ ch, text, options, why });
const QCM = [
  q(1,"Que désigne XR ?",["Un terme générique regroupant VR, AR et MR","Une quatrième technologie distincte","Un casque autonome","Un moteur 3D"],"XR (Extended Reality) englobe les trois."),
  q(1,"Un technicien voit la vraie machine avec des flèches numériques sur les pièces. C'est de la…",["AR","VR","Vidéo 360°","Simulation non immersive"],"Le réel reste la base, enrichi."),
  q(1,"Répéter sans danger une procédure dans une usine entièrement simulée :",["VR","AR","MR avec une seule flèche","Photographie interactive"],"Pas besoin de voir la vraie usine."),
  q(1,"L'immersion est principalement…",["Une propriété du système et de l'expérience","Le sentiment subjectif d'être là","La vitesse du réseau","Un type de contrôleur"],"Que permet le dispositif ?"),
  q(1,"La présence correspond à…",["Le sentiment subjectif d'être dans l'environnement","La résolution de l'écran","Le champ de vision","Le nombre d'objets de la scène"],"Que ressent la personne ?"),
  q(1,"Deux personnes, même casque, même scène, mais impression différente d'« être là ». Qu'est-ce qui varie ?",["La présence","Le champ de vision du casque","La latence du dispositif","Le nom de la technologie"],"Le dispositif est identique."),
  q(1,"Une immersion élevée…",["Favorise la présence sans la garantir","Garantit la même présence pour tous","Supprime l'interaction","Est synonyme de présence"],"Les différences individuelles comptent."),
  q(1,"Un grand mur d'images occupant une grande partie du champ visuel est…",["Semi-immersif","Non immersif","Immersif total","De la réalité augmentée"],"Non immersif = PC ; immersif = casque."),
  q(1,"La caractéristique de la MR est surtout…",["Une intégration spatiale et interactive forte entre réel et virtuel","Le masquage total du réel","L'absence de capteurs","L'usage exclusif du smartphone"],"Ex. créature qui se cache derrière un objet réel."),
  q(1,"Ordre usuel sur le continuum réel–virtuel :",["Monde réel → AR → MR → VR → Monde virtuel","Monde réel → VR → AR → MR","AR → Monde réel → VR → MR","MR → AR → Monde réel → VR"],"Un schéma de lecture, pas des frontières absolues."),
  q(1,"Une application affiche un canapé qui flotte et traverse le sol. Quel point fait défaut ?",["La cohérence et l'alignement spatial","Le retour haptique","La stéréoscopie du casque","Le standard OpenXR"],"Un objet AR doit sembler posé et rester en place."),
  q(1,"Un moniteur montre une animation 3D préenregistrée, la perspective ne change pas avec la tête :",["Affichage 3D classique, sans XR","VR immersive","AR","MR"],"« 3D » ne suffit pas (TD1, situation S4)."),

  q(2,"Quel ordre représente la boucle XR ?",["Utilisateur → capteurs → tracking → application → rendu → affichage","Capteurs → rendu → tracking → affichage → application","Application → capteurs → affichage → tracking → rendu","Affichage → rendu → capteurs → utilisateur → tracking"],"Puis l'utilisateur perçoit et bouge à nouveau."),
  q(2,"La stéréoscopie consiste à…",["Présenter une image légèrement différente à chaque œil","Doubler la fréquence de l'écran","Utiliser deux contrôleurs","Diffuser un son stéréo"],"Elle donne un indice de profondeur."),
  q(2,"Le FOV est…",["L'étendue du monde visible d'un regard","Le délai mouvement-image","Le nombre de pixels","La fréquence d'actualisation"],"Un FOV réduit donne un effet tunnel."),
  q(2,"Objets nets mais qui réagissent avec retard quand on tourne la tête. Paramètre prioritaire ?",["La latence","La résolution","Le FOV","La couleur des matériaux"],"Un délai crée de l'inconfort."),
  q(2,"Quel capteur mesure la vitesse de rotation ?",["Gyroscope","Accéléromètre","Capteur de profondeur","Microphone"],"L'accéléromètre mesure les accélérations."),
  q(2,"L'accéléromètre mesure…",["Les accélérations, dont l'effet de la gravité","La distance des surfaces","La direction du regard","La vitesse de rotation seulement"],"Une mesure instantanée ne donne pas une position fiable."),
  q(2,"La pose d'un objet est…",["Sa position et son orientation","Sa position seule","Son orientation seule","Sa taille et sa couleur"],"Pose = où + dans quelle direction."),
  q(2,"En 3DoF, on suit…",["Yaw, pitch et roll","Les translations X, Y, Z","Les rotations et les translations","Uniquement les mains"],"3 rotations."),
  q(2,"Que faut-il ajouter à 3DoF pour obtenir 6DoF ?",["Trois translations","Trois rotations de plus","Un second écran","Un eye tracker"],"Avancer, se décaler, se baisser."),
  q(2,"Le « yaw » correspond à…",["Tourner la tête à gauche / droite","Regarder en haut / en bas","Incliner la tête vers l'épaule","Avancer la tête"],"Comme dire « non »."),
  q(2,"Le « roll » correspond à…",["Incliner la tête vers une épaule","Hocher la tête « oui »","Dire « non » de la tête","Se baisser"],"Pitch = oui ; yaw = non."),
  q(2,"Un jeu 3DoF permet d'avancer avec le joystick. Cela signifie que…",["Le suivi physique reste 3DoF","Le casque devient 6DoF","Le tracking est outside-in","La latence est nulle"],"Déplacement commandé ≠ suivi physique."),
  q(2,"En inside-out, les capteurs sont…",["Sur le casque / l'appareil","Fixés dans la pièce","Sur un serveur distant","Dans le moteur Unity"],"Ils observent l'environnement."),
  q(2,"Même casques dans quatre salles sans les modifier :",["Inside-out","Outside-in","Stations fixes calibrées","3DoF obligatoire"],"Déploiement simple et mobile."),
  q(2,"Une limite typique de l'outside-in :",["Équipement fixe, calibration, zone couverte limitée","Impossible à utiliser en VR","Aucun suivi de position","Dépend uniquement du joystick"],"Infrastructure installée dans l'espace."),
  q(2,"La commande couramment associée à la préhension est…",["Grip","Joystick","Bouton menu","Eye tracking"],"Trigger : souvent sélectionner / activer."),
  q(2,"Qui décide qu'une pression sur le grip signifie « saisir la tasse » ?",["L'application","Le capteur","L'écran","L'accéléromètre"],"Le contrôleur fournit seulement la valeur."),
  q(2,"Le retour haptique…",["Confirme une interaction sans reproduire le poids ni la texture","Reproduit exactement le poids de l'objet","Remplace l'affichage","Mesure la rotation"],"Vibration de confirmation."),
  q(2,"OpenXR est…",["Un standard ouvert d'interface entre applications et runtimes XR","Un capteur de mouvement","Un moteur 3D","Un modèle de casque"],"Il facilite la portabilité sans la garantir."),
  q(2,"Un avantage du casque connecté à un PC :",["Plus de puissance de calcul pour les scènes détaillées","Aucune installation","Mobilité toujours supérieure","Pas besoin d'écran"],"Le PC fait le rendu."),
  q(2,"Un SDK est…",["Une boîte à outils de développement (bibliothèques, docs, exemples)","Forcément une couche d'exécution","Un capteur","Un écran"],"À ne pas confondre avec le runtime."),

  q(3,"Quel Component possède tout GameObject ?",["Transform","Rigidbody","Mesh Renderer","Collider"],"Position, rotation, échelle."),
  q(3,"Un GameObject est avant tout…",["Un conteneur qui reçoit des Components","Un fichier image","Un script C#","Une caméra"],"Les Components donnent les capacités."),
  q(3,"Quelle zone affiche les Components de l'objet sélectionné ?",["Inspector","Hierarchy","Project","Console"],"Hierarchy liste les objets."),
  q(3,"La vue Game montre…",["Ce que la caméra de l'application affiche","Le point de vue libre du développeur","La liste des Assets","Les erreurs"],"Scene = vue libre."),
  q(3,"Où trouve-t-on les messages d'erreur des scripts ?",["Console","Inspector","Scene","Hierarchy"],""),
  q(3,"Un Prefab sert à…",["Réutiliser un GameObject configuré","Éclairer la scène","Gérer la physique","Compiler le C#"],"Ex. vingt chaises identiques."),
  q(3,"La position locale est exprimée par rapport…",["Au parent","Au monde de la Scene","À la caméra","À l'écran"],"Globale = monde."),
  q(3,"Quelle lumière est comparable au soleil ?",["Directional Light","Point Light","Spot Light","Aucune"],"Point = ampoule ; Spot = cône."),
  q(3,"Quel Component permet à une balle de tomber sous la gravité ?",["Rigidbody","Collider","Mesh Renderer","Transform"],"Corps physique dynamique."),
  q(3,"Un Trigger sert à…",["Détecter un passage sans bloquer l'objet","Rendre un objet visible","Appliquer une texture","Créer un Prefab"],"L'objet traverse et déclenche un événement."),
  q(3,"Quel Component rend un objet visible ?",["Mesh Renderer","Box Collider","Rigidbody","XR Origin"],""),
  q(3,"Régler une lampe une seule fois au démarrage :",["Start()","Update()","Rotate()","deltaTime"],"Start = initialisation."),
  q(3,"Pourquoi multiplier par Time.deltaTime ?",["Pour réduire la dépendance au nombre d'images par seconde","Pour accélérer le GPU","Pour activer la gravité","Pour initialiser OpenXR"],"Mouvement régulier."),
  q(3,"Un script C# attachable à un GameObject hérite de…",["MonoBehaviour","Transform","GameObject","XRRig"],"Il devient un Component."),
  q(3,"Quel élément configure le fournisseur XR du projet ?",["XR Plug-in Management","XR Interaction Toolkit","XR Origin","Inspector"],""),
  q(3,"Pour déplacer virtuellement tout l'utilisateur de 2 m, on déplace…",["XR Origin","La Main Camera seule","Un contrôleur","La lumière"],"Il porte caméra et contrôleurs."),
  q(3,"Que NE reproduit PAS fidèlement le simulateur sur PC ?",["Le confort et la cybersickness","La structure XR Origin","Les interactions logiques","La simulation au clavier"],"Ni présence, ni tracking réel."),

  q(4,"Une pièce est à portée de la main virtuelle. Composant à privilégier ?",["XR Direct Interactor","XR Ray Interactor uniquement","Teleportation Provider","EventSystem"],"Interaction directe."),
  q(4,"Sélectionner une machine à 4 mètres :",["XR Ray Interactor","XR Direct Interactor","Rigidbody","Snap Turn"],"Pointage à distance."),
  q(4,"Le rayon touche un bouton non encore choisi : quel événement ?",["Hover","Select","Activate","Release"],"Survol sans validation."),
  q(4,"Quel composant coordonne Interactors et Interactables ?",["XR Interaction Manager","Rigidbody","Camera","Canvas"],""),
  q(4,"Pour un XR Grab Interactable, Select correspond généralement à…",["Le début de la saisie","La destruction de l'objet","La téléportation","Le survol"],""),
  q(4,"Utiliser un outil déjà tenu correspond à…",["Activate","Hover","Select","GameObject.SetActive"],"Activate ≠ SetActive."),
  q(4,"Cycle Grab correct :",["Détection → saisie → suivi → libération","Saisie → détection → libération → suivi","Libération → suivi → saisie → détection","Suivi → détection → libération → saisie"],""),
  q(4,"Un cube avec Mesh Renderer et Collider est-il saisissable en XR ?",["Non, il faut les composants d'interaction","Oui, toujours","Oui, si une lumière l'éclaire","Oui, s'il a une texture"],"Ex. XR Grab Interactable."),
  q(4,"Différence réponse / feedback :",["La réponse est le changement produit ; le feedback l'information qui le fait comprendre","Ce sont toujours des synonymes","Le feedback est l'action de l'utilisateur","La réponse est uniquement sonore"],""),
  q(4,"Quelle technique limite les longues translations visuelles artificielles ?",["Téléportation","Continuous Move","Smooth Turn","Hover"],"Souvent plus confortable."),
  q(4,"Le Snap Turn…",["Fait tourner par pas angulaires (ex. 30°)","Fait avancer en continu","Téléporte vers une ancre","Saisit un objet"],""),
  q(4,"La téléportation transforme principalement…",["Le XR Origin","Le Canvas","L'Attach Transform","La texture du sol"],"Tout l'utilisateur se déplace."),
  q(4,"En XRI 3.x, qui coordonne la locomotion ?",["Locomotion Mediator","XR Grab Interactable","EventSystem","Mesh Filter"],"Provider demande, Body Transformer applique."),
  q(4,"Pour un menu placé dans le monde 3D, le Canvas doit être en mode…",["World Space","Screen Space Overlay","Console","Prefab"],""),
  q(4,"Pour qu'un Canvas reçoive les raycasts des contrôleurs, il lui faut…",["Tracked Device Graphic Raycaster","Un Rigidbody","Un Spot Light","Un Teleportation Anchor"],"+ XR UI Input Module sur l'EventSystem."),
  q(4,"L'Attach Transform définit…",["Le repère d'attache de l'objet pendant la saisie","La destination de téléportation","La couleur au survol","La caméra XR"],""),
  q(4,"Le head-gaze estime le regard à partir de…",["L'orientation de la tête","La position réelle des pupilles","La pose des mains","Le joystick"],"L'eye tracking mesure les yeux."),
  q(4,"Une limite du hand tracking :",["Occlusions et commandes moins explicites","Impose de tenir deux contrôleurs","Offre trop de retour haptique","Ne fonctionne qu'en 2D"],""),
  q(4,"Les Interaction Layer Masks de XRI servent à…",["Filtrer quels Interactor et Interactable peuvent interagir","Régler la gravité","Choisir le casque","Compresser les textures"],"Différents des Layers physiques."),

  q(5,"Rôle principal du système de Vision :",["Interpréter les observations et fournir des résultats exploitables","Créer les GameObjects","Animer directement les objets","Gérer la physique Unity"],""),
  q(5,"Qui transforme OPEN en ouverture de porte ?",["La logique Unity","La caméra seule","Le système de Vision en modifiant la scène","Le format JSON"],"Unity décide et agit."),
  q(5,"Quel résultat peut être transmis à Unity ?",["Un geste reconnu avec un score de confiance","Obligatoirement l'image brute complète","Obligatoirement une position 3D en mètres","Uniquement un son"],""),
  q(5,"confidence = 0.92 signifie…",["Un score du modèle, pas forcément 92 % de chances d'être correct","Exactement 92 % de chances d'être correct","92 images par seconde","Une profondeur de 0,92 m"],"Dépend de la calibration."),
  q(5,"Une bounding box…",["Localise approximativement un objet dans l'image","Donne seule sa position 3D","Reconnaît les gestes","Transporte les données"],""),
  q(5,"hand_x = 0.65 en coordonnées normalisées signifie…",["65 % de la largeur de l'image depuis l'origine","65 mètres","65 pixels toujours","65 % de confiance"],""),
  q(5,"JSON est…",["Un format de données, pas un moyen de transport","Un protocole réseau","Un capteur","Un composant Unity de physique"],""),
  q(5,"De nombreuses positions par seconde : solution adaptée ?",["Socket / flux continu","Fichier lu occasionnellement","Capture d'écran manuelle","Un Prefab"],""),
  q(5,"La confiance d'une commande est faible. On…",["Ignore la commande incertaine","L'exécute trois fois","Ferme l'application","Augmente la gravité"],"Évite les faux déclenchements."),
  q(5,"OPEN → OPEN → OPEN. Bonne réponse logique :",["Mémoriser la dernière commande et ne pas la relancer","Ouvrir trois fois","Alterner avec CLOSE","Supprimer la porte"],""),
  q(5,"Pour détecter une donnée trop ancienne, on utilise…",["Un horodatage","Une bounding box","Un material","Un Collider"],""),
  q(5,"Pourquoi une position 2D ne suffit-elle pas pour une position 3D ?",["La profondeur n'est pas explicitement connue","Unity ne lit pas les nombres","Une image n'a pas de largeur","JSON l'interdit"],"Il faut une règle de correspondance."),
  q(5,"Dans le TP du chapitre 5, la source de données est…",["Simulée localement par un script","Un serveur cloud","Une vraie machine industrielle","Un casque obligatoire"],"Pas de liaison réseau réelle."),
  q(5,"Quelle chaîne est correcte ?",["Observer → interpréter → communiquer → décider → agir → informer","Agir → observer → décider → interpréter","Communiquer → agir → observer → informer","Décider → observer → agir → interpréter"],"")
];

// Flashcards : [chapitre, recto, verso]
const CARDS = [
  [1,"VR","Environnement numérique simulé, explorable et interactif ; le réel est largement masqué."],
  [1,"AR","Le monde réel enrichi d'éléments numériques cohérents, souvent interactifs et en temps réel."],
  [1,"MR","Intégration spatiale et interactive plus forte entre objets réels et numériques."],
  [1,"XR","Terme générique : VR + AR + MR."],
  [1,"Immersion","Capacité du système à solliciter les sens et réduire la perception extérieure."],
  [1,"Présence","Sentiment subjectif d'être dans l'environnement représenté."],
  [1,"Les 3 niveaux d'immersion","Non immersif (écran), semi-immersif (grand mur), immersif (casque)."],
  [1,"Feedback","Retour d'information : visuel, sonore ou tactile."],
  [1,"7 domaines d'application","Industrie, formation, éducation, santé, architecture, jeux, patrimoine."],
  [2,"Boucle XR","Utilisateur → capteurs → tracking → application → rendu → affichage."],
  [2,"Stéréoscopie","Une image par œil, légèrement différente → profondeur."],
  [2,"FOV","Champ de vision : étendue visible d'un regard."],
  [2,"Latence motion-to-photon","Délai entre le mouvement et la réponse visuelle."],
  [2,"Rafraîchissement","Nombre d'actualisations de l'écran par seconde (Hz)."],
  [2,"Gyroscope / accéléromètre","Vitesse de rotation / accélérations (dont gravité)."],
  [2,"Pose","Position + orientation."],
  [2,"3DoF","Yaw, pitch, roll (rotations)."],
  [2,"6DoF","3 rotations + 3 translations."],
  [2,"Inside-out","Capteurs sur l'appareil qui observent l'environnement."],
  [2,"Outside-in","Infrastructure externe (caméras, stations, balises) dans la pièce."],
  [2,"Runtime XR","Logiciel qui gère la plateforme : tracking, affichage, matériel."],
  [2,"OpenXR","Standard ouvert d'interface entre applications et runtimes."],
  [2,"Trigger / Grip (contrôleur)","Sélectionner-activer (index) / saisir."],
  [3,"GameObject","Conteneur ; ses Components lui donnent propriétés et comportements."],
  [3,"Transform","Position, rotation, échelle. Présent sur tout GameObject."],
  [3,"Scene vs Game","Vue libre du développeur vs rendu de la caméra."],
  [3,"Inspector / Hierarchy","Components de l'objet sélectionné / liste des GameObjects."],
  [3,"Prefab","GameObject configuré, réutilisable."],
  [3,"Collider","Forme utilisée pour détecter les contacts."],
  [3,"Rigidbody","Corps physique dynamique : masse, gravité, forces."],
  [3,"Start() / Update()","Une fois au début / à chaque frame."],
  [3,"Time.deltaTime","Temps écoulé entre deux images."],
  [3,"XR Origin","Repère reliant l'espace de tracking à la Scene (caméra + contrôleurs)."],
  [3,"XR Plug-in Management","Configure le fournisseur XR du projet."],
  [4,"Boucle d'interaction","Perception → intention → action → réponse → feedback."],
  [4,"XR Direct Interactor","Interaction avec un objet proche, à portée de main."],
  [4,"XR Ray Interactor","Pointage à distance avec un rayon."],
  [4,"Interactor / Interactable","Ce qui cherche à agir / l'objet qui peut réagir."],
  [4,"Hover","Cible survolée, rien n'est validé."],
  [4,"Select","La cible est choisie (début du Grab)."],
  [4,"Activate","Action contextuelle sur l'objet sélectionné."],
  [4,"XR Grab Interactable","Rend un objet saisissable : prise, suivi, libération."],
  [4,"Cybersickness","Nausée, fatigue, vertige liés aux conflits sensoriels."],
  [4,"Canvas World Space","Interface placée dans le monde 3D."],
  [4,"5 règles d'interaction","Partir de la tâche, logique stable, montrer le possible, confort, tester au-delà de la technique."],
  [5,"Rôle de la Vision / d'Unity","Observer et interpréter / décider et agir."],
  [5,"Donnée interprétée","Information issue de l'analyse : geste, classe, position, pose."],
  [5,"Score de confiance","Confiance donnée par le modèle ; pas automatiquement une probabilité."],
  [5,"Bounding box","Rectangle (x, y, w, h) qui localise un objet dans l'image."],
  [5,"Socket","Canal pour échanger des messages répétés entre processus ou machines."],
  [5,"Commande répétée","Mémoriser la dernière commande acceptée et filtrer."],
  [5,"Format vs transport","JSON, texte = format ; fichier, API, socket = transport."]
];
