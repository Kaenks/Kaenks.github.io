# Känks – Hinweise fürs Aktualisieren

- Die App liegt in `app/`. Versionsnummer bei jedem Update an **vier** Stellen hochzählen, sonst bekommt niemand die neuen Dateien:
  `app/version.json`, `app/kk.js` (`VERSION`), `app/sw.js` (`V`), `site.js` (`version`).
- Dazu oben in `NEWS` (`app/index.html`) einen kurzen Eintrag in Deutsch, Türkisch und Englisch.
- Neue Datei in `app/`? In `FILES` in `app/sw.js` eintragen (wird sonst offline nicht gefunden).
- Online testen ohne Server: `lobby.html?mock=1`, jedes Tab ist ein eigenes Handy.

- NEWS entries: keep them short and generic (e.g. "Verbesserungen und Optimierungen", "Fehlerbehebungen", "Sicherheit"); do not describe technical details. A new game or feature may be named in one short line.
- Always ask the user before pushing/publishing.
