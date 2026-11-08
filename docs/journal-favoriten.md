# Favoriten in der Journal-Bildauswahl

Bei mehreren hundert Karten findet eine Lehrkraft ihre täglich genutzten
Karten sonst nur über Ordner und Suche. Jede Karte in der Bildauswahl trägt
deshalb oben links einen Stern.

- Ein Tippen auf den Stern markiert die Karte, ein zweites entfernt sie wieder.
  Der Stern ist von der Kartenauswahl getrennt: Markieren wählt die Karte nicht
  mit aus.
- In der Ordnerübersicht steht „Favoriten“ als erste Kachel mit Kartenanzahl
  und führt in eine Ansicht nur der markierten Karten. Die Suche wirkt dort wie
  in einem Ordner.
- Favoriten gehören zur Lehrkraft, nicht zum Browser oder Notizbuch, und stehen
  daher auch an einem anderen Gerät zur Verfügung.

## Speicherung

`GET` und `PUT` auf `/api/journal/favorites` lesen und schreiben
`{"favorites": ["/assets/journal/…"]}`. Abgelegt wird die Liste wie die
eigenen Wortlisten unter `TAFEL_DATA_DIR/<Benutzer-ID>/settings/journal-favorites.json`.

Beide Routen setzen eine Anmeldung voraus. Gespeichert werden höchstens 500
Einträge, jeder höchstens 512 Zeichen lang; angenommen werden nur Adressen, die
mit `/assets/journal/` beginnen und kein `..` enthalten. Doppelte Einträge
entfallen. Geschrieben wird gesperrt und atomar.

Gespeichert werden nur Kartenadressen. Eine inzwischen entfernte Karte bleibt
ohne Wirkung: Die Bildauswahl zeigt und zählt nur Favoriten, zu denen es die
Karte noch gibt. Die Markierungen überstehen damit auch das Verkleinern der
Bilder nicht automatisch – wird eine Karte künftig unter einem neuen Dateinamen
abgelegt, muss sie neu markiert werden.

## Prüfung

```sh
node node_modules/typescript/bin/tsc --noEmit
npx --no-install eslint src/components/JournalImagePicker.tsx src/app/api/journal/favorites/route.ts
```
