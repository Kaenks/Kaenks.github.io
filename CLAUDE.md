# Känks – Hinweise fürs Aktualisieren

- Die App liegt in `app/`. Versionsnummer bei jedem Update an **vier** Stellen hochzählen, sonst bekommt niemand die neuen Dateien:
  `app/version.json`, `app/kk.js` (`VERSION`), `app/sw.js` (`V`), `site.js` (`version`).
- Dazu oben in `NEWS` (`app/index.html`) einen kurzen Eintrag in Deutsch, Türkisch und Englisch.
- Neue Datei in `app/`? In `FILES` in `app/sw.js` eintragen (wird sonst offline nicht gefunden).
- Online testen ohne Server: `lobby.html?mock=1`, jedes Tab ist ein eigenes Handy.

- NEWS entries: keep them short and generic (e.g. "Verbesserungen und Optimierungen", "Fehlerbehebungen", "Sicherheit"); do not describe technical details. A new game or feature may be named in one short line.
- Always ask the user before pushing/publishing.

- Jede Änderung auch auf der Website (`index.html`: Spieleliste, Texte) und in `datenschutz.html` + `app/datenschutz.html` (beide gleich halten) nachziehen, wenn sie davon betroffen sind.

## Känks TV (app/tv.html, tv.js, tv-data.js)
- Läuft in alten TV-Browsern (Samsung 2021 = Chromium 76): kein `?.`/`??`, kein clamp/min/max, color-mix, flex-gap, aspect-ratio, inset. Feste Bühne 1920 × 1080 px, einmal skaliert. Bewegt werden nur transform und opacity.
- Zeigt nie Geheimnisse (Impostor, Pantomime-Wort, Ziel, Bombenzeit). Neues Online-Spiel = eigene Ansicht in `G` + Farbe in `TINT`.
- Emojis kommen als Bilder aus `art/tv-emoji.bin` (TVs haben oft nur schwarz-weiße). `tv-data.js` enthält Kopien von SIT (bomb.js) und CAT (slf.js): bei Änderungen dort mitziehen.
