# Känks – Hinweise fürs Aktualisieren

- Die App liegt in `app/`. Bei **jedem** Update (auch nur Website) zum Schluss `python3 tools/version.py 7.3.4` ausführen: setzt die Nummer in
  `app/version.json`, `app/kk.js`, `app/sw.js`, `site.js` und hängt sie an jede geladene Datei. Es muss `OK` melden, sonst sehen Leute (vor allem im Instagram-/TikTok-Browser) die alte Version.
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
