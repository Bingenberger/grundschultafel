# Erweiterung um 20 Journal-Karten

Diese Auswahl ergänzt noch fehlende Motive aus
[Tagestransparenz_Kartenbibliothek.md](../public/assets/journal/Tagestransparenz_Kartenbibliothek.md).
Sie verteilt sich auf Tagesablauf, Unterrichtsphasen, Methoden, Aktivitäten,
Unterstützung, Ereignisse, Klassendienste, Rollen, Material und Steuerkarten.

Die Bilder wurden einzeln mit der integrierten Bildgenerierung erzeugt.
Als Stilreferenzen dienen die vorhandenen Karten SACHUNTERRICHT und
PARTNERARBEIT: weißer Hintergrund, gedeckte Aquarellfarben, feine Konturen
und eine große schwarze Überschrift unten. Das Format ist 1536 × 1024 Pixel
(Querformat 3:2), PNG.

Die vollständigen Gestaltungsvorgaben und Einzelprompts stehen in
[journal-erweiterung-20-prompts.json](journal-erweiterung-20-prompts.json).

## Dateien

Alle Pfade sind relativ zu `public/assets/journal/`.

| Karte | Datei |
| --- | --- |
| Morgenkreis | `tagesablauf/MORGENKREIS.png` |
| Ankommen | `tagesablauf/ANKOMMEN.png` |
| Bewegungspause | `tagesablauf/BEWEGUNGSPAUSE.png` |
| Tagesrückblick | `tagesablauf/TAGESRÜCKBLICK.png` |
| Einstieg | `unterrichtsphasen/EINSTIEG.png` |
| Reflexion | `unterrichtsphasen/REFLEXION.png` |
| Lernspiel | `arbeitsformen/LERNSPIEL.png` |
| Projektarbeit | `arbeitsformen/PROJEKTARBEIT.png` |
| Vorlesen | `aktivitaeten/VORLESEN.png` |
| Experimentieren | `aktivitaeten/EXPERIMENTIEREN.png` |
| Hilfe holen | `rueckmeldung/HILFE_HOLEN.png` |
| Partnerfeedback | `rueckmeldung/PARTNERFEEDBACK.png` |
| Geburtstag | `ereignisse/GEBURTSTAG.png` |
| Ausflug | `ereignisse/AUSFLUG.png` |
| Tafeldienst | `klassendienste/TAFELDIENST.png` |
| Austeildienst | `klassendienste/AUSTEILDIENST.png` |
| Pflanzendienst | `klassendienste/PFLANZENDIENST.png` |
| Zeitwache | `rollen/ZEITWACHE.png` |
| Schere | `material/SCHERE.png` |
| Jetzt | `steuerkarten/JETZT.png` |

Die neuen Karten nutzen echte Unterordner und werden von der Journal-Auswahl
automatisch dort einsortiert. Die zuvor vorhandenen 22 Karten behalten ihre
bisherigen Pfade. Nach dieser Erweiterung umfasste der Repository-Bestand
42 Bildkarten. Eine [zweite Erweiterung](journal-erweiterung-20-2.md) ergänzt
weitere 20 Karten.

Für eine Serverinstallation die Unterordner samt Bildern nach
`TAFEL_ASSET_DIR/journal/` übernehmen. Die Anwendung liest die Verzeichnisse
beim Öffnen der Auswahl neu ein. Weitere Details zur Ablage:
[journal-ordner.md](journal-ordner.md).
