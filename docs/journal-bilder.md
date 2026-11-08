# Ergänzende Journal-Bilder

Die PNG-Dateien liegen unter `public/assets/journal/`. Die vier vorhandenen
Karten DEUTSCH, MATHEMATIK, FRÜHSTÜCK und PAUSE bleiben unverändert.

## Gestaltung und Erzeugung

Erstellt mit dem integrierten Bildgenerierungswerkzeug am 8. November 2026.
Die vorhandenen Journal-Karten wurden als visuelle Stilreferenzen verwendet.
Jede neue Karte wurde einzeln erzeugt.

Gemeinsame Gestaltungsvorgaben im Prompt (gekürzte englische Fassung):

> One finished landscape 3:2 German primary-school daily schedule card, PNG,
> white opaque background. Match the reference cards closely: delicate
> graphite/ink outlines, softly textured hand-painted watercolour in muted
> sage green, dusty blue, warm ochre, terracotta, cream; friendly children's
> book illustration, tiny restrained decorative dots/swirls. A cohesive
> vignette occupies the upper roughly 70% with generous white margin.
> Bottom 20% is a large perfectly readable black heavy geometric sans serif
> uppercase German title, centered. Keep a white gap between artwork and
> title. Fit the entire title on one line with safe margins. No border,
> rounded card, drop shadow, watermark or other words. Exactly one card.

Pro Bild wird das folgende Motiv ergänzt und der Dateiname ohne `.png` als
exakte Überschrift vorgegeben:

| Datei | Motiv im Einzelprompt |
| --- | --- |
| SACHUNTERRICHT.png | Globus, Lupe über einem Blatt, Eichenblatt, Eichel, Keimling im Glas und Hufeisenmagnet. |
| ENGLISCH.png | Zwei Kinder begrüßen sich; Buch und kleine britische Flagge als Sprachsymbol. |
| MUSIK.png | Xylofon, Schlägel, Blockflöte, Tamburin und Musiknoten. |
| KUNST.png | Farbpalette, Pinsel, Wasserglas und ein Kinderbild mit Haus und Sonne. |
| SPORT.png | Fußball, Springseil, Kegel, Reifen und Turnschuhe. |
| RELIGION.png | Zwei Kinder, Kerze, offenes Buch, kleines Holzkreuz und Olivenzweig. |
| ETHIK.png | Drei Kinder teilen ein Herz; Olivenzweig und Sonne stehen für Mitgefühl und Fairness. |
| WERKEN.png | Kinderschere, Holzstücke, kleiner Holzhammer, Wolle und gefaltetes Papier. |
| EINZELARBEIT.png | Ein Kind schreibt konzentriert am eigenen Tisch in ein Heft. |
| PARTNERARBEIT.png | Zwei Kinder bearbeiten gemeinsam ein Heft an einem Tisch. |
| GRUPPENARBEIT.png | Vier Kinder gestalten gemeinsam ein Plakat an einem Gruppentisch. |
| SITZKREIS.png | Kinder sitzen im Kreis auf einem Teppich; ein Kind hält einen Sprechstein. |
| STATIONENARBEIT.png | Drei Arbeitstische mit Naturmaterial, Rechenmaterial und Buch; Kinder arbeiten an den Stationen. |
| FREIARBEIT.png | Drei Kinder wählen verschiedene Aufgaben: Bauen, Lesen und Puzzle. |
| WOCHENPLAN.png | Plan auf einem Klemmbrett mit fünf Spalten, Fachsymbolen und Häkchen; Stift und Sanduhr. |
| KLASSENRAT.png | Kinder im Stuhlhalbkreis, Redestab und Handmeldung als Zeichen eines gemeinsamen Gesprächs. |
| LESEN.png | Zwei Kinder lesen auf einem Teppich, daneben ein Bücherstapel. |
| AUFRÄUMEN.png | Kinder räumen Bausteine, Bücher und Stifte an ihre Plätze. |

## In einer Serverinstallation verwenden

Die Journal-API liest aus `TAFEL_ASSET_DIR/journal`, standardmäßig
`data/assets/journal`. Die Karten aus `public/assets/journal/` müssen für den
Serverbetrieb in dieses Asset-Verzeichnis übernommen werden; dafür genügen die
[verkleinerten `.webp`-Karten](journal-bildgroessen.md), die großen PNG-Originale
werden nicht benötigt. Das Verzeichnis
wird bei jedem Aufruf der Bildauswahl eingelesen; eine feste Bildliste im
Frontend muss nicht ergänzt werden. Das Docker-Image übernimmt diese
Unterrichtsbilder nicht automatisch.
