# CO2 Footprint

Eine kleine Demo zur Darstellung von CO2-Emissionen von Ländern und Unternehmen.

## Verwendung

Öffne `index.html` in einem aktuellen Browser. Für Bootstrap wird eine Internetverbindung benötigt.

## Funktionen

- Die Navigation klappt auf schmalen Bildschirmen ein.
- Das Seitenmenü und die Tabelle stehen auf kleinen Bildschirmen untereinander und auf größeren nebeneinander.
- Die Tabelle kann horizontal gescrollt werden, wenn sie nicht ganz auf den Bildschirm passt.
- Das Suchfeld durchsucht alle Werte einer Zeile, also Land, Unternehmen, Emission und Jahr.
- Ein Klick auf eine Tabellenüberschrift sortiert die Tabelle. Ein weiterer Klick kehrt die Reihenfolge um.
- Die Auswahl im Header ändert die Schreibrichtung zwischen LTR und RTL.
- Links im Menü und Footer springen zu Bereichen auf derselben Seite.

## Aufbau

Die Seite verwendet Bootstrap 5.3.8 für das responsive Layout und die mobile Navigation. Die Suche und Sortierung stehen in `app.js`: Die Suche vergleicht den Text mit den Tabellenzeilen, und die Sortierung ordnet Namen als Text sowie Emissionswerte und Jahre als Zahlen. Für LTR und RTL wird das passende Bootstrap-Stylesheet verwendet. Die Richtungsauswahl übersetzt die Inhalte nicht.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Seitenaufbau, Navigation und Beispieldaten |
| `app.js` | Richtungswechsel, Suche und Sortierung |
| `style.css` | Kleine zusätzliche Formatierungen |
| `image/Logo_Co2.png` | Logo und Favicon |
| `README.md` | Diese Projektbeschreibung |

## Hinweise

Die Tabelle nennt keine Einheit für die Emissionswerte.

Die Suche läuft im Browser. Der eingegebene Text wird mit den Tabellenzeilen verglichen und nicht als HTML oder ausführbarer Code eingesetzt.

## Weiterführende Links

- [Bootstrap-Dokumentation](https://getbootstrap.com/docs/5.3/)
- [Bootstrap: Raster](https://getbootstrap.com/docs/5.3/layout/grid/)
- [Bootstrap: RTL-Unterstützung](https://getbootstrap.com/docs/5.3/getting-started/rtl/)
- [Öffentliches Projekt-Repository](https://github.com/Expressivitelegendaiire/co2-footprint-htm)
