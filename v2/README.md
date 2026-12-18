# qapdex Portal v2 — Preview (v2.1)

Eigenständige Preview-Fassung des qapdex-Portals. Das Original (v1) läuft unverändert auf der Root-URL.

## Links

- **Preview:** [index.html](./index.html) — https://qapdex-maker.github.io/v2/
- **Original:** [../index.html](../index.html) — https://qapdex-maker.github.io/
- **Lesbare Notizen:** [notes.html](./notes.html)
- **Technische Notizen:** [NOTES.md](./NOTES.md)
- **Diese Kurzübersicht:** [README.md](./README.md)

## Status

- **Typ:** Preview / Entwurf, nicht als produktives Finale markiert.
- **Inhalt:** 13 Projekte (12 `live`, 1 `soon`), 5 Kategorien, 6 Filter.
- **v2.1:** dunkler Hero mit Orbit-Visual, „Neu in v2“-Feature-Section, farbige Kategorien, aktualisierte Navigation/Kopie und überarbeitete Notizen.
- **Features:** Karten, Kategorie-Filter, DE/EN-Umschaltung, responsives Layout (1/2/3 Spalten), Link zurück zum Original und zu den Notizen.
- **Deployment:** GitHub Pages, Ordner `/v2/`; der Root-Ordner bleibt inhaltlich unangetastet.

## Root-Integration

Die Root-Fassung (v1) verlinkt die v2 an drei Stellen:

- Gelbe Leiste oben mit „V2 ansehen →“.
- Dritter CTA im Hero: „v2 Preview →“.
- Footer-Link „v2 Preview“.

Der Rest der Root-Seite bleibt unverändert. Die Root-Leiste und der CTA enthalten statische Zahlen (13 Projekte / 5 Kategorien); bei Änderungen an der Projektliste auch dort anpassen.

## Dateien

| Datei | Zweck |
| --- | --- |
| `index.html` | Die v2-Preview selbst (v2.1). |
| `notes.html` | Lesbare Notizen-/Statusseite, verlinkt aus der Preview. |
| `NOTES.md` | Technische Details, Testergebnisse und Changelog. |
| `README.md` | Diese Kurzübersicht. |

## Aktualisieren

1. `index.html` öffnen und im `pages`-Array das neue Projekt ergänzen: `name`, `cat`, `status` (`live`/`soon`), `desc.de`, `desc.en`, `href`.
2. Bei Änderungen an der Kartenzahl die statischen Zahlen im Hero und in der Root-Leiste anpassen (13/5 sind aktuell hart codiert).
3. Lokal prüfen: Seite öffnen, Filter und DE/EN testen, 320–1440 px prüfen, keine Console-Fehler prüfen.
4. Änderungen committen und nach `main` pushen. GitHub Pages baut `/v2/` automatisch neu.
5. Nach dem Build (ca. 30–60 Sekunden) `/v2/`, `notes.html` und `/` erneut prüfen.

## Sicherheit/Hinweise

- Der Preview ist öffentlich zugänglich, weil GitHub Pages und das Repo öffentlich sind.
- Es werden keine Analytics, Cookies oder Login-Daten verwendet.
- Die Fonts werden von Google Fonts geladen; offline greift der Fallback auf Systemfonts.
- Die Projektlinks sind teils externe Repos/Linktrees und öffnen sich mit `target="_blank"`.
