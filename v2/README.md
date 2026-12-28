# qapdex Atelier-Index (`/v2/`)

Eigenständige Fassung des Portals. Das Original läuft unverändert unter `/`.

## Links

- **Index:** [index.html](./index.html) — https://qapdex-maker.github.io/v2/
- **Original:** [../index.html](../index.html) — https://qapdex-maker.github.io/
- **Nova:** [../nova/](../nova/)
- **Nova Docs:** [../nova/docs/](../nova/docs/)
- **Notizen:** [notes.html](./notes.html)
- **Technik:** [NOTES.md](./NOTES.md)

## Status

- **Typ:** Atelier-Index mit Studio-Dossier, kein Kartenraster.
- **Inhalt:** 17 Werke (16 `live`, 1 angekündigt).
- **Bedienung:** Katalog links, Dossier rechts, Domänenfilter, `/` oder `⌘K`, DE/EN, Papier/Tinte/Glas. Standard ohne gespeicherte Wahl: Glas.
- **Pfade:** intern relativ (`../macrohard/`, `../nova/docs/`), damit GitHub Pages und lokale Aufrufe dieselben Ziele treffen.

## Dateien

| Datei | Zweck |
| --- | --- |
| `index.html` | Atelier-Index |
| `notes.html` | Lesbare Notizen |
| `NOTES.md` | Technische Details |
| `README.md` | Diese Übersicht |
| `wetterkarte.html` | Statische Wetterkarte, unverändert |

## Aktualisieren

1. In `index.html` das Array `WORKS` ergänzen: Name, Domäne, Status, Texte, Kennzahlen, Links.
2. Nur belegte Zahlen aus dem Repository eintragen.
3. `notes.html`, diese Datei und `NOTES.md` nachziehen.
4. Lokal Filter, Sprungleiste, DE/EN, Papier/Tinte/Glas und 320–1440 px prüfen.
