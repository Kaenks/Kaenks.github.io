# Känks-Website kostenlos online stellen (GitHub Pages)

Dauer: ca. 10 Minuten. Kosten: 0 €.

## 1. Eigene E-Mail für Känks anlegen
Leg eine neue Gmail an, z. B. **kaenks@proton.me** (ist schon eingetragen).
Wenn der Name schon vergeben ist: öffne `site.js` und ändere ganz oben `mailUser`.
Dort stehen auch Name, Ort, TikTok/Instagram-Links und die Version – nur dort ändern.

## 2. GitHub-Konto
Auf https://github.com kostenlos registrieren (am besten mit der Känks-Mail).
Benutzername z. B. **kaenks** → deine Website heißt dann https://kaenks.github.io

## 3. Repository anlegen
- Oben rechts „+“ → „New repository“
- Name: **kaenks.github.io** (genau so, mit deinem Benutzernamen statt „kaenks“)
- „Public“ auswählen → „Create repository“

## 4. Dateien hochladen
- Im neuen Repository: „uploading an existing file“ anklicken
- ALLE Dateien und den Ordner `fonts` aus diesem Ordner reinziehen (index.html muss ganz oben liegen, nicht in einem Unterordner)
- Unten „Commit changes“

## 5. Einschalten
- Settings → Pages → Source: „Deploy from a branch“, Branch: **main**, Ordner **/ (root)** → Save
- Nach 1–2 Minuten ist die Seite unter https://kaenks.github.io online

## 5b. Känks als App aufs iPhone (mit Känks-Symbol)
Die spielbare App liegt im Ordner `app` und wird automatisch mit hochgeladen.
1. Auf dem iPhone in **Safari** öffnen: https://kaenks.github.io/app/ (statt „kaenks“ dein Benutzername)
2. Unten auf Teilen (Quadrat mit Pfeil) → **„Zum Home-Bildschirm“** → „Hinzufügen“
3. Jetzt ist Känks mit dem echten Känks-Symbol auf dem Home-Bildschirm und startet im Vollbild – wie eine richtige App.
Deine Freunde machen es genauso mit demselben Link.

Wichtig: Beim Hochladen muss der Ordner `app` mit allen Unterordnern (`img`, `icons`, `fonts`) dabei sein.
Ordner hochziehen geht nur am Computer im Browser. Am Handy lieber den Computer nehmen.

## 6. Für den App Store
In App Store Connect trägst du ein:
- Datenschutz-URL: https://kaenks.github.io/datenschutz.html
- Support-URL: https://kaenks.github.io

## Später (optional)
Eigene Domain wie kaenks.app kaufen → Settings → Pages → „Custom domain“.
