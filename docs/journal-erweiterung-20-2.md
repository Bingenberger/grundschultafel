# Zweite Erweiterung um 20 Journal-Karten

Diese Motive ergänzen die noch offenen Karten aus
[Tagestransparenz_Kartenbibliothek.md](../public/assets/journal/Tagestransparenz_Kartenbibliothek.md).
Alle 20 wurden vor der Erzeugung mit dem vorhandenen Bestand abgeglichen.

Erzeugt mit der integrierten Bildgenerierung, jeweils als einzelne PNG-Karte
im Querformat 1536 × 1024 Pixel. Die bestehenden Karten SACHUNTERRICHT und
PARTNERARBEIT dienen als Stilreferenzen: weißer Hintergrund, feine Konturen,
gedeckte Aquarellfarben und große schwarze Großbuchstaben unten.
Die vollständigen Prompts stehen in
[journal-erweiterung-20-2-prompts.json](journal-erweiterung-20-2-prompts.json).

## Dateien

Alle Pfade sind relativ zu `public/assets/journal/`.

| Karte | Datei |
| --- | --- |
| Schwimmen | `faecher/SCHWIMMEN.png` |
| Deutsch als Zweitsprache (DaZ) | `faecher/DAZ.png` |
| Computerunterricht | `faecher/COMPUTERUNTERRICHT.png` |
| Förderunterricht | `faecher/FÖRDERUNTERRICHT.png` |
| Kalender | `tagesablauf/KALENDER.png` |
| Wetter | `tagesablauf/WETTER.png` |
| Mittagessen | `tagesablauf/MITTAGESSEN.png` |
| Ruhepause | `tagesablauf/RUHEPAUSE.png` |
| Plenum | `sozialformen/PLENUM.png` |
| Kinositz | `sitzordnungen/KINOSITZ.png` |
| Stuhlkreis | `sitzordnungen/STUHLKREIS.png` |
| Lernziel | `unterrichtsphasen/LERNZIEL.png` |
| Übung | `unterrichtsphasen/ÜBUNG.png` |
| Schreiben | `aktivitaeten/SCHREIBEN.png` |
| Kopfrechnen | `aktivitaeten/KOPFRECHNEN.png` |
| Kehrdienst | `klassendienste/KEHRDIENST.png` |
| Mülldienst | `klassendienste/MÜLLDIENST.png` |
| Danach | `steuerkarten/DANACH.png` |
| Erledigt | `steuerkarten/ERLEDIGT.png` |
| Tablet | `material/TABLET.png` |

Die Journal-Auswahl erkennt die neuen Karten automatisch in ihren jeweiligen
Unterordnern. Zusammen mit den vorherigen 42 Karten umfasst der Repository-Bestand
nach dieser Erweiterung 62 Bildkarten. Die bisherigen Bilder und Pfade bleiben
unverändert.

Eine [dritte Erweiterung](journal-erweiterung-20-3.md) ergänzt weitere 20 Karten.

Für den laufenden Server die Unterordner samt Bildern nach
`TAFEL_ASSET_DIR/journal/` übernehmen; siehe
[journal-ordner.md](journal-ordner.md).
