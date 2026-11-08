# Journal-Karten verkleinern

Die erzeugten Karten sind große PNG-Dateien (1536 × 1024 px, rund 2 MB).
Angezeigt werden sie nie breiter als etwa 184 px (Journal-Seitenleiste) bzw.
170 px (Bildauswahl). Für das Repository werden sie deshalb auf **768 px
Breite als WebP mit Qualität 80** verkleinert – das ist immer noch ein
Vierfaches der Anzeigegröße und damit auch auf hochauflösenden Displays
scharf.

| | 242 Karten | hochgerechnet auf 500 |
| --- | --- | --- |
| PNG-Originale | 462 MB | ≈ 950 MB |
| WebP 768 px / q80 | 12,2 MB (Ø 51 KB) | ≈ 25 MB |

## Ablauf

```sh
npm run optimize:journal
```

Das Skript `scripts/optimize-journal-images.cjs` durchsucht
`public/assets/journal/` rekursiv und legt zu jeder PNG-/JPEG-Datei eine
gleichnamige `.webp`-Datei **daneben**. Vorhandene Originale werden dabei
weder gelöscht noch überschrieben, und bereits aktuelle WebP-Dateien
(neuer als ihr Original) werden übersprungen. Nach dem Hinzufügen neuer
Karten genügt ein erneuter Aufruf.

Optionen: `--force` (alles neu erzeugen), `--dry-run`, `--width 768`,
`--quality 80`, `--root PFAD`. Selbst eingestellte WebP-Dateien ohne Original
werden nicht angefasst; ist eine davon größer als 400 KB, nennt das Skript sie
am Ende als Hinweis.

## Originale und Repository

Die Originale bleiben lokal im selben Ordner liegen. Nach GitHub gelangen sie
nicht: `.gitignore` schließt `/public/assets/journal/**/*.png`, `*.jpg` und
`*.jpeg` aus, eingecheckt werden nur die `.webp`-Karten. Damit existieren die
Originale ausschließlich auf diesem Rechner – eine eigene Sicherung außerhalb
des Repositorys ist sinnvoll.

`src/lib/journalLibrary.ts` bietet eine Karte nur einmal an: Liegt zu einem
PNG/JPEG eine gleichnamige `.webp`-Datei, wird das Original übersprungen. In
einer Arbeitskopie mit Originalen und auf einem Server, der nur die
WebP-Karten erhalten hat, zeigt die Bildauswahl deshalb denselben Bestand.

## Bereits gespeicherte Tagespläne

Ältere Notizbücher und Vorlagen verweisen auf `…/NAME.png`. Liefert eine
Installation nur noch die WebP-Karte aus, beantwortet
`src/app/assets/[...segments]/route.ts` eine solche Anfrage mit der
gleichnamigen `.webp`-Datei. Gespeicherte Tagespläne bleiben damit gültig.

## Prüfung

```sh
node scripts/optimize-journal-images.cjs --dry-run
node scripts/test-journal.cjs
```
