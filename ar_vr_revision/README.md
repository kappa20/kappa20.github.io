# Révision AR / VR

Fiches visuelles, QCM, flashcards, démo 3DoF/6DoF et duel en direct (chapitres 1 à 5).

- Contenu : `js/data.js` (fiches, QCM — première option = bonne réponse — et flashcards).
- Site statique : ouvrir `index.html` ou servir avec `python3 -m http.server`.
- PDF : `google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=resume.pdf "file://$PWD/resume.html"`
- Supabase (`js/cloud.js`) : classement dans la table `scores` et salons publics via Realtime Presence.
- Police : Press Start 2P (`vendor/pressstart.woff2`, licence OFL).
- Duel : pair à pair via PeerJS (`vendor/peerjs.min.js`, licence MIT) et son serveur public de mise en relation.
