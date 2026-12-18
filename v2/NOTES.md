# v2-Preview — technische Notizen

Stand: 18.12.2026  
Repo: `qapdex-maker/qapdex-maker.github.io`  
Preview: `https://qapdex-maker.github.io/v2/`  
Original: `https://qapdex-maker.github.io/` (unverändert)

## 1. Zweck

Die v2 ist eine separate Preview-Fassung unter `/v2/`. Sie wird nicht über die Root-URL ausgerollt. Das Original bleibt auf `/` erreichbar und wird nicht überschrieben.

## 2. Dateien

- `index.html` — die v2-Preview (eigenständige HTML-Datei mit Inline-CSS/-JS).
- `notes.html` — lesbare Status-/Notizseite mit Links, Teststand und Update-Anleitung.
- `NOTES.md` — diese technische Dokumentation.
- `README.md` — Kurzfassung und Links.

## 3. Inhalt / Daten

Die Projektliste liegt als `pages`-Array im Script von `index.html`. Aktuell 13 Einträge, 5 Kategorien, 12 `live` und 1 `soon`.

| # | Name | Kategorie | Status | Link |
| --- | --- | --- | --- | --- |
| 1 | selfhost.os | Self-hosted App | live | https://qapdex-maker.github.io/awesome-selfhosted/ |
| 2 | Expo Landing | Dev Tools | live | `expo/` |
| 3 | idun console | Self-hosted App | live | `idun/` |
| 4 | Graph Metadata Hub | Microsoft | live | `msgraph/react/` |
| 5 | dotnet-skills | Dev Tools | live | https://github.com/qapdex-maker/dotnet-skills |
| 6 | ubuntu-termux | Dev Tools | live | https://github.com/qapdex-maker/ubuntu-termux |
| 7 | antigravity-cli-termux | Dev Tools | live | https://github.com/qapdex-maker/Antigravity-Termux-CLI |
| 8 | CatPop | Meme / Token | live | `catpop/` |
| 9 | PEPEMEME | Meme / Token | live | https://linktr.ee/PEPEMEM |
| 10 | EXiL 126 | Event | soon | `exil/` |
| 11 | JSmol Workbench | Dev Tools | live | `jsmol/` |
| 12 | Reaktions-Sandbox | Dev Tools | live | `jsmol/reaction.html` |
| 13 | MakerOS | Self-hosted App | live | `macrohard/` |

Kategorien: Self-hosted App (3), Dev Tools (6), Meme / Token (2), Microsoft (1), Event (1).

Statische Hero-Zahlen: 13 Projekte, 5 Kategorien, DE/EN. Sie sind bewusst hart codiert; bei neuen Einträgen müssen sie angepasst werden.

## 4. Was gegenüber dem Draft behoben war

Der ursprüngliche Draft (`v2.html`) war ein zusammengeschnittenes, unvollständiges Dokument:

- Ein erster CSS-Block war abgebrochen (`.pcard .status-soon{color` ohne Ende) und mit einem HTML-Kommentar sowie einem zweiten `<style>` verknüpft.
- Es fehlten `</head>`, `<body>`, `</body>` und `</html>`.
- Der Body hatte keine Klasse `v2`, obwohl der Großteil der CSS auf `body.v2` / `html.v2` passte — dadurch blieben viele Styles unwirksam.
- In der Projektliste stand `$CATPOP`; PEPEMEME hatte leere Beschreibungen.
- Die Hero-Zahlen lauteten 14/7, tatsächlich waren es 13 Karten/5 Kategorien.
- Der Sprachwechsel aktualisierte nur Karten, nicht die statische Seite; der Filter war nur Text, ohne Funktioniertheit.

Die finale Fassung:

- nutzt genau einen vollständigen CSS-Block und ein Script;
- hat saubere `<html>`, `<head>`, `<body>`- und `</html>`-Tags;
- setzt `html`/`body` auf die `v2`-Klasse;
- ersetzt `$CATPOP` durch `CatPop` und ergänzt DE/EN-Beschreibungen für CatPop und PEPEMEME;
- korrigiert die Zahlen auf 13/5;
- implementiert einen echten Kategorie-Filter;
- aktualisiert beim Sprachwechsel alle `data-de`/`data-en`-Elemente einschließlich der Überschrift;
- macht das Layout responsiv (1 Spalte ≤600 px, 2 Spalten ≤900 px, 3 Spalten darüber);
- macht den Header unter 600 px nicht mehr sticky, damit er nicht über den Inhalt schwebt und kein Overflow erzeugt;
- fügt einen Link „Original“ und einen Link „Notizen“ hinzu.

## 5. Teststand (18.12.2026)

Getestet mit Playwright/Chromium und HTTP-Prüfungen.

- Desktop 1440 px: 13 Karten, 6 Filter, Filter „Dev Tools“ zeigt 6 Karten, DE/EN-Wechsel funktioniert, keine Console-/Page-Errors.
- Mobile 390 px: 13 Karten einspaltig, Header umbricht sauber, kein horizontales Überlaufen.
- Breiten 320, 360, 390, 600, 768, 900, 1440 px: `document.documentElement.scrollWidth == innerWidth` in allen getesteten Fällen.
- Links geprüft (HTTP 200): `expo/`, `idun/`, `msgraph/react/`, `jsmol/`, `jsmol/reaction.html`, `macrohard/`, `catpop/`, `exil/`, `awesome-selfhosted/`.
- GitHub Pages: Preview wird unter `/v2/` ausgeliefert; Original bleibt unter `/` unverändert.

Hinweis: Die Prüfung der Projektlinks deckt die wichtigsten internen Unterseiten ab; externe GitHub-/Linktree-Links wurden nicht alle einzeln geöffnet.

## 6. Bekannte Limitierungen

- 13 Karten in einer 3-spaltigen Grid erzeugen auf Desktop eine letzte Zeile mit einem Eintrag; kosmetisch.
- Die Kategorie-Marquee ist dekorativ und schneidet auf Mobilgeräten bewusst ab.
- Die Inhalte sind hart codiert; neue Projekte erfordern einen Edit von `index.html` und ggf. Anpassung der Hero-Zahlen.
- Keine Analytics, Cookies, Auth oder serverseitige Funktionen.
- Die Fonts kommen von Google Fonts; ohne Netzwerk greifen Systemfonts.
- Der Preview ist öffentlich; er ist nicht für sensible Daten gedacht.

## 7. Update-/Deploy-Ablauf

1. `v2/index.html` bearbeiten (`pages`-Array, ggf. Hero-Zahlen).
2. Lokal prüfen (Browser, Filter, DE/EN, Responsiv).
3. Committen und nach `main` pushen:
   ```bash
   git add v2/index.html v2/notes.html v2/NOTES.md v2/README.md
   git commit -m "feat(portal): update v2 preview"
   git push origin main
   ```
4. GitHub Pages baut automatisch. Nach ca. 30–60 Sekunden `/v2/` und `/` erneut prüfen.
5. Bei Bedarf `notes.html` und diese Dateien aktualisieren.

## 8. Changelog

- **18.12.2026** — Erste vollständige v2-Preview unter `/v2/` erstellt. Draft bereinigt, Filter und DE/EN ergänzt, responsiv gemacht, Notizen/README angelegt. Original auf `/` bleibt unverändert.
