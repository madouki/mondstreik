# Mondstreik

Ein humorvolles 3D-Point-and-Click-Adventure auf Deutsch, direkt im Browser.

**[Jetzt spielen](https://madouki.github.io/mondstreik/)**

![Mondstreik](vorschau.jpg)

Der Mond hat die Arbeit niedergelegt. Das Meer ist weg, die Schiffe liegen schief, und Laternenanzünderin Tilda Zunder hat seit drei Wochen Nachtschicht.

Auch auf itch.io: https://madouki4781.itch.io/mondstreik

## Kapitel
1. **Mondstreik**: Der Mond bleibt liegen, bis seine Forderungen erfüllt sind.
2. **Der Nebelwald**: Der Mond ist im Urlaub, Tilda sucht eine Vertretung. Kapitel 2 lässt sich im Titelbild direkt starten.

## Steuerung
- Klick: gehen, Dinge und Figuren benutzen. Oder erst unten ein Verb wählen: Begaffen, Anquatschen, Einsacken, Rumfummeln
- Rechtsklick: begaffen
- Gegenstand unten anklicken, dann auf etwas anwenden oder mit einem anderen kombinieren
- Leertaste: zeigt alles Interessante
- Notizbuch: Aufgaben, Tipps und die letzten Gespräche
- Doppelklick: rennen, an Türen sofort hindurch
- Esc: ganzes Gespräch überspringen, Ziffern 1 bis 9: Antwort wählen

## Kapitel 3: Der Mond am Strand
Zwei Spielfiguren: Tilda auf der Insel, Zollkrebs Knips daheim im Hafen. Der Knopf oben rechts oder Taste W wechselt, die Rohrpost schickt Gegenstände hin und her.

## Kapitel 4: Das Amt für Himmelskörper
Der Mond ist zurück, aber der Käse hängt noch. Zwei Monde, eine Stelle, und das Amt macht seit 1954 Mittagspause. Mit Amtsrat Schleich und Pluto.

## Orden für Unfug
Siebenundzwanzig Orden lassen sich freischalten, zu sehen im Notizbuch. Tipp: Kombiniere alles mit allem, und sei ruhig unhöflich.

## Pixel 1992
Taste P oder die Optionen schalten auf grobe Pixel und wenige Farben um. Das läuft auch auf schwachen Rechnern deutlich schneller.

## Zu langsam?
Unter „Optionen“ lässt sich die Grafik auf „Niedrig“ oder „Sehr niedrig“ stellen. Automatisch passt sie sich selbst an.

## Technik
three.js, Modelle aus Blender, Stimmen mit [Piper](https://github.com/rhasspy/piper) (Sprachdaten: Eva K., Karlsson und Ramona aus dem M-AILABS-Datensatz, Kerstin und Thorsten CC0).

Schriften: Chelsea Market und Rammetto One (SIL Open Font License).

Lokal starten: `python3 -m http.server`, dann http://localhost:8000 öffnen.

## Bauen
`main.js` und die `story*.js` sind der Quelltext. `node bau.mjs` (in den Quelldateien) fasst sie mit three.js (MIT-Lizenz) zu `spiel.js` zusammen.
