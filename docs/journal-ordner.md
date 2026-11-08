# Journal-Kartenbibliothek und Ordner

Grundlage ist die vom Projekt bereitgestellte
[Tagestransparenz_Kartenbibliothek.md](../public/assets/journal/Tagestransparenz_Kartenbibliothek.md).
Die dort genannten Karten sind ein Ausbauplan. Eine leere Kategorie bedeutet,
dass dafür noch keine Bildkarten vorhanden sind.

Die Bildauswahl öffnet eine Ordnerübersicht mit Kartenanzahl. „Alle Karten“ und
die Suche in der Übersicht durchsuchen den gesamten Bestand. Innerhalb eines
Ordners sucht die Suche auch in seinen Unterordnern. Ausgewählte Karten bleiben
beim Ordnerwechsel erhalten und werden in Auswahlreihenfolge eingefügt. Häufig
genutzte Karten lassen sich mit dem Stern als [Favoriten](journal-favoriten.md)
markieren; sie stehen dann als erste Kachel der Ordnerübersicht bereit.

## Kategorien für neue Bilddateien

Neue Bilder können unter `TAFEL_ASSET_DIR/journal/` in diese Verzeichnisse
einsortiert werden. Für im Repository gepflegte Bilder gilt dieselbe Struktur
unter `public/assets/journal/`; zum Serverbetrieb müssen die Bilder weiterhin
in das konfigurierte Asset-Verzeichnis übernommen werden.

| Verzeichnis | Anzeige |
| --- | --- |
| faecher | Fächer und Lernbereiche |
| tagesablauf | Tagesablauf, Rituale und Ganztag |
| sozialformen | Sozialformen |
| sitzordnungen | Sitzordnungen |
| unterrichtsphasen | Unterrichtsphasen und Ziele |
| arbeitsformen | Arbeitsformen und Methoden |
| aktivitaeten | Unterrichtsaktivitäten |
| rueckmeldung | Rückmeldung und Unterstützung |
| ereignisse | Ereignisse und Lernorte |
| klassendienste | Klassendienste |
| rollen | Ämter und Gruppenrollen |
| material | Material und Handlungen |
| steuerkarten | Steuerkarten |

Sozialformen und Sitzordnungen sowie Klassendienste und Ämter/Gruppenrollen
sind entsprechend der Bibliothek getrennt. Weitere eigene Ordner und
Unterordner werden automatisch erkannt, z. B.
`faecher/Sprachen/FRANZÖSISCH.png`. Dateinamen liefern die Suchbezeichnungen.
PNG, JPG, JPEG, WebP, GIF und SVG sind zulässig. Markdown-Dateien werden nicht
als Karten angeboten. Symbolische Links werden nicht eingelesen.

Liegt neben einem PNG oder JPEG eine gleichnamige `.webp`-Datei, wird nur diese
angeboten. So bleiben die großen Originale im Ordner liegen, während die
[verkleinerten Karten](journal-bildgroessen.md) ausgeliefert und eingecheckt
werden.

## Vorhandene Karten und Kompatibilität

Die ursprünglich vorhandenen 22 Karten bleiben an ihren bisherigen Speicherorten und werden
über `src/lib/journalCatalog.ts` virtuellen Ordnern zugeordnet. Dadurch bleiben
die Bildadressen bereits gespeicherter Tagespläne gültig. Weitere flach abgelegte,
unbekannte Karten erscheinen unter „Weitere Karten“. Neue Karten sollten in
passende Unterordner gelegt werden, damit keine Codeänderung zur Zuordnung nötig ist.
Bestehende, bereits verwendete Bilder sollten nicht nachträglich verschoben werden.

Die [erste Erweiterung um 20 Karten](journal-erweiterung-20.md), die
[zweite Erweiterung um 20 Karten](journal-erweiterung-20-2.md), die
[dritte Erweiterung um 20 Karten](journal-erweiterung-20-3.md), die
[vierte Erweiterung um 20 Karten](journal-erweiterung-20-4.md), die
[fünfte Erweiterung um 20 Karten](journal-erweiterung-20-5.md), die
[sechste Erweiterung um 20 Karten](journal-erweiterung-20-6.md), die
[siebte Erweiterung um 20 Karten](journal-erweiterung-20-7.md), die
[achte Erweiterung um 20 Karten](journal-erweiterung-20-8.md), die
[neunte Erweiterung um 20 Karten](journal-erweiterung-20-9.md), die
[zehnte Erweiterung um 20 Karten](journal-erweiterung-20-10.md) und die
[elfte Erweiterung um 20 Karten](journal-erweiterung-20-11.md) nutzen bereits
die oben beschriebenen Unterordner. Der Repository-Bestand umfasst damit
242 Bildkarten.

`/api/journal` liefert `cards` (URL, Name und Ordner), `folders` (ID, Anzeigename
und rekursive Kartenanzahl) sowie weiterhin die bisherige flache Liste `images`.

## Prüfung

```sh
node scripts/test-journal.cjs
node node_modules/typescript/bin/tsc --noEmit
npx --no-install eslint src/components/JournalImagePicker.tsx src/lib/journalCatalog.ts src/lib/journalLibrary.ts src/app/api/journal/route.ts src/app/api/journal/favorites/route.ts 'src/app/assets/[...segments]/route.ts'
```
