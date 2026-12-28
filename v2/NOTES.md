# Atelier-Index — technische Notizen

Stand: 28.12.2026  
Repo: `qapdex-maker/qapdex-maker.github.io`  
Index: `https://qapdex-maker.github.io/v2/`  
Original: `https://qapdex-maker.github.io/`

## 1. Zweck

`/v2/` ist ein eigenständiger Studio-Index. Er ersetzt das bisherige Kartenraster der v2-Preview. Das Root-Portal bleibt die neo-brutale Kartenfassung.

## 2. Aufbau

- Masthead mit Links zu `/`, `/nova/`, `/nova/docs/` und den Notizen.
- Katalog als nummerierte Liste, gruppiert über Domänenfilter.
- Dossier mit Text, Kennzahlen, Stack und Deep Links.
- Sprungleiste über `/` oder `⌘K`.
- Mobile: Katalog zuerst, Dossier als Vollfläche nach Auswahl.

## 3. Katalog

| # | Werk | Domäne | Status | Pfad |
| --- | --- | --- | --- | --- |
| 1 | MakerOS | Systeme | live | `../macrohard/` |
| 2 | Graph Metadata Hub | Systeme | live | `../msgraph/react/` |
| 3 | idun console | Systeme | live | `../idun/` |
| 4 | selfhost.os | Systeme | live | `https://qapdex-maker.github.io/awesome-selfhosted/` |
| 5 | Nova | Nova | live | `../nova/` |
| 6 | Nova Docs | Nova | live | `../nova/docs/` |
| 7 | Expo Landing | Werkstatt | live | `../expo/` |
| 8 | JSmol | Werkstatt | live | `../jsmol/` |
| 9 | dotnet-skills | Werkstatt | live | GitHub |
| 10 | Termux-Ubuntu-LTS | Werkstatt | live | GitHub |
| 11 | Antigravity CLI | Werkstatt | live | GitHub |
| 12 | CatPop | Zeichen | live | `../catpop/` |
| 13 | MEMEPEPE | Zeichen | live | `../pepemem/` |
| 14 | PEPEMEME | Zeichen | live | `../pepememe/` |
| 15 | Ring (RNG) | Zeichen | live | `../rng/` |
| 16 | EXiL 126 | Ereignis | soon | `../exil/` |
| 17 | Wetterkarte | Archiv | live | `wetterkarte.html` |

Deep Links im Dossier: `/msgraph/`, JSmol-Unterseiten, `/catpop/linktr/`, idun-sdk, idun-playground, foundry-agent-webapp, Expo-Plan, PEPEMEME-Linktree.

## 4. Belegte Kennzahlen

- MakerOS: 25 Apps in `macrohard/assets/app.js`, Version `2.11.55`, 347 Tests laut README/CI.
- Graph: `schemaVersion` 1.4.874.1, Sync 2026-12-22, Extraktion 2026-12-28, `pathCount` 11806 (v1.0) und 19232 (beta), 17 CSDL-Skizzen.
- JSmol: Jmol 16.3.53, 19 Dateien unter `jsmol/data/`, Vendor-Ordner 50 MB, MolGrid mit 12 Instanzen.
- idun: SDK 1.0.35, 17 Anbieter, laut `idun/index.html`.
- Wetterkarte: 19 Städte, laut Seitenbeschreibung.
- Nova: 1 eigener Computer, 2 Kanäle, 4 Schritte im Arbeitskreis, laut `nova/index.html`.

Die ältere README-Zahl 18.243 Endpoints steht nur noch als Kommentar in `app.jsx` und entspricht nicht den aktuellen `pathCount`-Werten. Der Index verwendet deshalb die JSON-Zählungen.

## 5. Technik

- Eine HTML-Datei, Inline-CSS/JS, Google Fonts mit System-Fallback.
- Sprache in `localStorage.qpd_lang`, wie das Root-Portal.
- Thema in `localStorage.qpd_v2_theme`: `paper`, `ink` oder `glass`. Ohne gespeicherte Wahl startet `/v2/` in `glass`.
- Ohne JavaScript bleibt eine Linkliste im `<noscript>`.
- `wetterkarte.html` bleibt unverändert.
