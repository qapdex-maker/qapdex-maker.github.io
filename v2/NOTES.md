# v2.1-Preview — technische Notizen

Stand: 18.12.2026  
Repo: `qapdex-maker/qapdex-maker.github.io`  
Preview: `https://qapdex-maker.github.io/v2/`  
Original: `https://qapdex-maker.github.io/` (unverändert)

## 1. Zweck

Die v2 ist eine separate Preview-Fassung unter `/v2/`. Sie wird nicht über die Root-URL ausgerollt. Das Original bleibt auf `/` erreichbar und wird nicht überschrieben. Die Root-Fassung verlinkt die v2 über eine gelbe Leiste, einen Hero-CTA und einen Footer-Link.

## 2. Dateien

- `index.html` — die v2-Preview v2.1 (eigenständige HTML-Datei mit Inline-CSS/-JS).
- `notes.html` — lesbare Status-/Notizseite mit Links, Teststand und Update-Anleitung.
- `NOTES.md` — diese technische Dokumentation.
- `README.md` — Kurzfassung und Links.

## 3. Inhalt / Daten

Die Projektliste liegt als `pages`-Array im Script von `index.html`. Aktuell 15 Einträge, 5 Kategorien, 14 `live` und 1 `soon`.

| # | Name | Kategorie | Status | Link |
| --- | --- | --- | --- | --- |
| 1 | selfhost.os | Self-hosted App | live | https://qapdex-maker.github.io/awesome-selfhosted/ |
| 2 | Expo Landing | Dev Tools | live | `expo/` |
| 3 | idun console | Self-hosted App | live | `idun/` |
| 4 | Graph Metadata Hub | Microsoft | live | `msgraph/react/` |
| 5 | dotnet-skills | Dev Tools | live | https://github.com/qapdex-maker/dotnet-skills |
| 6 | Termux-Ubuntu-LTS | Dev Tools | live | https://github.com/qapdex-maker/Termux-Ubuntu-LTS |
| 7 | antigravity-cli-termux | Dev Tools | live | https://github.com/qapdex-maker/Antigravity-Termux-CLI |
| 8 | CatPop | Meme / Token | live | `catpop/` |
| 9 | PEPEMEME | Meme / Token | live | https://linktr.ee/PEPEMEM |
| 10 | EXiL 126 | Event | soon | `exil/` |
| 11 | JSmol Workbench | Dev Tools | live | `jsmol/` |
| 12 | Reaktions-Sandbox | Dev Tools | live | `jsmol/reaction.html` |
| 13 | MakerOS | Self-hosted App | live | `macrohard/` |
| 14 | Ring (RNG) | Meme / Token | live | `rng/` |
| 15 | Nova | Dev Tools | live | `nova/` |

Kategorien: Self-hosted App (3), Dev Tools (7), Meme / Token (2), Microsoft (1), Event (1).

Statische Hero-Zahlen: 15 Projekte, 5 Kategorien, DE/EN. Sie sind bewusst hart codiert; bei neuen Einträgen müssen sie angepasst werden — auch in der Root-Leiste und im Hero-CTA.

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

## 5. v2.1 — Redesign und Root-Integration

- **Dunkler Hero & Orbit-Visual:** Der Hero ist jetzt ein dunkles Panel mit Grid, Glow und einem orbitalen `v2`-Core statt der früheren hellen Karten. Vier Pillen (15 Projekte, 5 Kategorien, 14 live, 1 geplant) und die Preview-Zeile sind positioniert, um auf 320–1440 px keine Überlappung zu erzeugen.
- **„Neu in v2“-Section:** Eine eigene Feature-Section mit vier Karten (Filter, DE/EN, Responsiv, Ohne Build) macht die Version sichtbar. Die Navigation und der Footer haben einen neuen „Neu“-Eintrag.
- **Farbige Kategorien:** Die Karten-Pills nutzen jetzt die Kategorie-Farben (Self-hosted App = red, Dev Tools = blue, Microsoft = lila, Meme / Token = orange, Event = teal).
- **Kopie & Links:** Footer nennt „v2 Preview“, die visuelle „Entwurf“-Kennzeichnung ist durch „v2 Preview“ ersetzt; die Notizen wurden auf v2.1 aktualisiert.
- **Root-Integration:** Die Root-v1-Seite enthält eine gelbe Leiste mit „V2 ansehen →“, einen zusätzlichen Hero-CTA „v2 Preview →“ und einen Footer-Link „v2 Preview“. Der Rest der Root-Seite bleibt unverändert.
- **Notizen-Seite:** `notes.html` wurde auf dasselbe Design-System angehoben (dunkler Hero, Statuskarten, v2.1-Abschnitt, aktualisierte Testliste und Links).

## 6. Teststand (18.12.2026)

Getestet mit Playwright/Chromium und HTTP-Prüfungen.

### v2-Index

- Desktop 1440 px: 14 Karten, 6 Filter, Filter „Dev Tools“ zeigt 6 Karten, DE/EN-Wechsel funktioniert, keine Console-/Page-Errors.
- Tablet 768 px und mobil 390 px: 14 Karten, kein horizontales Überlaufen; Hero und Orbit brücken sauber um.
- Breiten 320, 360, 390, 600, 768, 900, 980 und 1440 px: `document.documentElement.scrollWidth == innerWidth` in allen getesteten Fällen.
- Orbit-Pills und „Preview · 18.12.2026“: keine Überlappung auf 1440, 980, 768, 390 und 320 px.
- Feature-Section: 4 Karten, deutsche Überschrift „Übersichtlicher. Einfacherer Sprachwechsel.“, Rechtschreibung „zwei-“ korrigiert.
- Links geprüft (HTTP 200): `expo/`, `idun/`, `msgraph/react/`, `jsmol/`, `jsmol/reaction.html`, `macrohard/`, `catpop/`, `exil/`, `awesome-selfhosted/`.
- GitHub Pages: Preview wird unter `/v2/` ausgeliefert; Original bleibt unter `/` unverändert.

### Notizen-Seite

- 1440, 980, 768, 390 und 320 px: dunkler Hero, 4 Statuskarten, 7 Tabellenzeilen, kein horizontales Überlaufen, keine Console-/Page-Errors.

### Root-v1

- Gelbe Leiste, Hero-CTA und Footer-Link verweisen auf `/v2/`.
- DE/EN-Umschaltung aktualisiert Leiste, CTA und Footer-Link.
- 1440, 980, 768, 390 und 320 px: kein horizontales Überlaufen, keine Console-/Page-Errors.

Hinweis: Die Prüfung der Projektlinks deckt die wichtigsten internen Unterseiten ab; externe GitHub-/Linktree-Links wurden nicht alle einzeln geöffnet.

## 7. Bekannte Limitierungen

- 14 Karten in einer 3-spaltigen Grid erzeugen auf Desktop eine letzte Zeile mit einem Eintrag; kosmetisch.
- Die Kategorie-Marquee ist dekorativ und schneidet auf Mobilgeräten bewusst ab.
- Die Inhalte sind hart codiert; neue Projekte erfordern einen Edit von `index.html` und ggf. Anpassung der Hero-Zahlen.
- Keine Analytics, Cookies, Auth oder serverseitige Funktionen.
- Die Fonts kommen von Google Fonts; ohne Netzwerk greifen Systemfonts.
- Der Preview ist öffentlich; er ist nicht für sensible Daten gedacht.

## 8. Update-/Deploy-Ablauf

1. `v2/index.html` bearbeiten (`pages`-Array, ggf. Hero-Zahlen).
2. Lokal prüfen (Browser, Filter, DE/EN, Responsiv, Orbit-Überlappungen).
3. Committen und nach `main` pushen:
   ```bash
   git add v2/index.html v2/notes.html v2/NOTES.md v2/README.md
   git commit -m "feat(portal): update v2 preview"
   git push origin main
   ```
4. GitHub Pages baut automatisch. Nach ca. 30–60 Sekunden `/v2/`, `notes.html` und `/` erneut prüfen.
5. Bei Bedarf `notes.html` und diese Dateien aktualisieren.

## 9. Changelog

- **18.12.2026** — Erste vollständige v2-Preview unter `/v2/` erstellt. Draft bereinigt, Filter und DE/EN ergänzt, responsiv gemacht, Notizen/README angelegt. Original auf `/` bleibt unverändert.
- **18.12.2026** — v2.1: dunkler Hero mit Orbit-Visual, „Neu in v2“-Feature-Section, farbige Kategorien, neue Nav-/Footer-Kopie, überarbeitete Notizen. Root-v1 verlinkt die v2 über Leiste, Hero-CTA und Footer. Original-Inhalte bleiben unverändert.
