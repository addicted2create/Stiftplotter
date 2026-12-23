# Stiftplotter Bambulab X2D by addicted2create

Ein kostenloses Browser-Werkzeug, das SVG-Dateien in G-Code umwandelt, damit ein 3D-Drucker (gedacht für den Bambu Lab X2D) mit einem Stifthalter als Zeichenplotter oder mit einem Schleppmesser als Schneideplotter arbeiten kann. Beim Start wählst du den Modus: **Zeichnen** oder **Schneiden**.

Alles läuft lokal in deinem Browser. Es werden keine Dateien hochgeladen und keine Daten gesendet. Die letzten Einstellungen merkt sich der Browser nur auf deinem eigenen Rechner.

> **WICHTIG: Bitte zuerst den Abschnitt „Haftungsausschluss“ und die „Sicherheitshinweise“ lesen. Die Nutzung erfolgt ausschließlich auf eigene Gefahr.**

---

## Ablauf in 6 Schritten

### 1. Stift im Stifthalter einrichten und Z-Wert ermitteln
- Stifthalter am Druckkopf anbringen und den Stift so einsetzen, dass die Stiftspitze einige Millimeter tiefer sitzt als die Düsenspitze (am besten federnd geführt).
- Papier flach und rutschfest auf dem Druckbett befestigen (Kreppband oder Magnete).
- Den Kopf vorsichtig **von oben** in kleinen Schritten absenken, bis die Stiftspitze das Papier gerade berührt.
- **Diesen Z-Wert notieren** („Z Stift unten“, Stift berührt das Papier). „Z Stift oben“ = dieser Wert + 3 bis 5 mm.
- Nie ruckartig oder zu tief fahren: Stift, Halter, Düse und Bett können beschädigt werden.

### 2. Stifthalter wieder entfernen
Das Homing darf **nicht** mit montiertem Stifthalter stattfinden, da der Kopf dabei das Bett anfährt und abtastet. Mit dem Halter ist außerdem der vordere Fahrbereich der **Düse** nicht erreichbar. Die Maschinen-Y-Untergrenze lässt den Maschinenursprung unverändert: Bei einem 256-mm-Bett und Y-Minimum 40 mm kann der Druckkopf von Maschinen-Y40 bis Y256 fahren. Sitzt die Stiftspitze 40 mm vor der Düse, erreicht sie dabei Papier-Y0 bis Y216; die hinteren 40 mm des Papiers sind nicht erreichbar. Die tatsächliche Grenze vorab prüfen und bei Bedarf Sicherheitsabstand einplanen.

### 3. G-Code mit dem Programm erstellen
1. Die Seite öffnen und eine SVG-Datei laden (oder ins Fenster ziehen).
2. Papier- und Druckbettgröße sowie die Lage der linken unteren Papierecke eintragen. Die **Maschinen-Y-Untergrenze** (Standard 40 mm) und den **Stiftversatz nach vorne** (Standard 40 mm) getrennt prüfen. Positive Versatzwerte bezeichnen eine Spitze vor der Düse, die Umrechnung ist Maschinen-Y = Papier-Y + Versatz. Beim Schneiden ist der Halterversatz separat gespeichert und standardmäßig 0 mm (bitte messen).
3. Größe, Drehung, Versatz und Zeichenart wählen. In der Vorschau und mit der Simulation das Ergebnis prüfen.
4. Die notierten Werte bei **Z Stift oben** und **Z Stift unten** (gelbes Feld) eintragen.
5. „G-Code speichern …“ klicken, die beiden Z-Höhen bestätigen. Es werden zwei Dateien erzeugt:
   - `…_Teil1_Homing.gcode`
   - `…_Teil2_Zeichnen.gcode`
6. Die rote Zone in der Vorschau ist für die Spitze nicht erreichbar (die Grenzlinie selbst ist erlaubt). Die Papierposition wird immer in realen Bettkoordinaten angegeben, die Maschinenkoordinaten werden erst beim G-Code-Export berechnet. „Einpassen“ berücksichtigt sie; bei einer Verletzung wird der Export blockiert, auch wenn das Zuschneiden am Papierrand aus ist. Beide Dateien auf den Drucker bringen (je nach Gerät per USB-Stick, Netzwerk oder Bambu Studio). Je nach Drucker wird eine rohe `.gcode`-Datei eventuell nicht akzeptiert.

### 4. Teil 1 ausführen (Homing, **ohne** Stifthalter)
Teil 1 starten. Der Drucker referenziert sich, das Bett fährt anschließend ein Stück nach unten und der Kopf fährt ohne Halter in die Mitte des erreichbaren XY-Bereichs. Warten, bis der Vorgang beendet ist.

### 5. Stifthalter montieren
Stifthalter mit Stift anbringen, **ohne** den Kopf per Hand stark zu verschieben. Papier prüfen. Stift und Halter auf festen Sitz prüfen.

### 6. Teil 2 ausführen (Zeichnen, **mit** Stifthalter)
Teil 2 starten und **neben dem Drucker bleiben**, Finger am Stopp-Knopf. Beim ersten Mal zuerst eine kleine, einfache Zeichnung testen. Zeichnet der Stift nicht: „Z Stift unten“ in Schritten von 0,2 mm verringern. Drückt oder kratzt er: erhöhen.

---

## Modus „Schneiden“ (Schleppmesser)

Im Schneidmodus werden nur die **Konturen** des SVG geschnitten (Löcher inklusive, keine Füllung). Innenkonturen werden zuerst geschnitten, der Außenrand zuletzt. Das Programm gleicht den Versatz der Klinge aus (Bögen an Ecken, Überschnitt bei geschlossenen Formen). Typischer Einsatz: Aufkleber aus Vinylfolie mit Trägerpapier („Kiss-Cut“: Folie ganz, Trägerpapier nicht durchschneiden).

Ablauf wie beim Zeichnen, mit diesen Unterschieden:
1. Klinge in den Klingenhalter einsetzen (Klinge nur wenig herausstehen lassen) und den Halter am Druckkopf befestigen. Den Halter noch **nicht** für das Homing montiert lassen.
2. Material plan und rutschfest auf eine **Schneidunterlage oder Opferplatte** legen. Die Bauplatte muss geschützt sein.
3. Z-Wert („Z Klinge unten“) von oben in kleinen Schritten ermitteln und mit einem **Probeschnitt** auf einem Reststück prüfen. Folie ganz durch, Trägerpapier nicht.
4. Klingenversatz, Eckenwinkel und Überschnitt bei Bedarf anpassen (Erklärung über das „?“).
5. Text und Formen in Inkscape in Pfade umwandeln. Linienschriften (Hershey) sind zum Schneiden ungeeignet.
6. G-Code speichern, Teil 1 (Homing) ohne Klingenhalter starten, dann den Klingenhalter montieren und Teil 2 (Schneiden) starten.

Der Klingenhalter ist starr und gleicht keine Höhenunterschiede aus. Nur plan aufliegendes, dünnes Material schneiden (Folie, Papier).

---

## Sicherheitshinweise und Warnungen

- **Nie unbeaufsichtigt laufen lassen.** Besonders beim ersten Durchlauf mit einer neuen Konfiguration anwesend bleiben und jederzeit stoppen können.
- **Kollisionsgefahr:** Falsche Z-Werte, falsche Papier- oder Bettmaße oder ein falsch montierter Halter können dazu führen, dass der Stift, der Halter, die Düse, das Heizbett oder die Bauplatte beschädigt werden. Immer zuerst die Z-Werte vorsichtig von oben ermitteln und prüfen.
- **Schneiden:** Die Klinge ist scharf, es besteht Schnittverletzungsgefahr beim Ein- und Ausbauen und beim Einstellen. Ein falscher Z-Wert kann die Klinge ins Heizbett oder die Bauplatte treiben. Immer eine Opferunterlage verwenden und Z von oben herantasten. Seitliche Schneidkräfte belasten den Druckkopf, deshalb niedrige Geschwindigkeit und Beschleunigung. Nur dünnes Material schneiden.
- **Zweite Düse / Anbauteile:** Bei Druckern mit mehreren Düsen oder Werkzeugen darf nichts über Papier oder Stift schleifen.
- **Düse und Bett bleiben kalt.** Der erzeugte G-Code enthält keine Heizbefehle. Prüfe das trotzdem selbst im G-Code und am Drucker. Bei heißer Düse oder heißem Bett besteht Verbrennungs- und Brandgefahr.
- **Bewegliche Teile:** Nicht in den Arbeitsbereich greifen, solange der Drucker läuft. Quetsch- und Verletzungsgefahr. Haare, Kleidung und Schmuck fernhalten.
- **Stifthalter sicher befestigen**, damit er sich während der Bewegung nicht löst und herunterfällt. Der Halter muss für den Drucker und die Last geeignet sein.
- **Geschwindigkeit und Beschleunigung niedrig halten.** Hohe Werte erzeugen Vibrationen, schlechte Linien und Verschleiß. Am Drucker ein ruhiges Geschwindigkeitsprofil (Silent/Standard) wählen, da höhere Profile die Werte im G-Code überschreiben können.
- **Keine Garantie für Funktion und Kompatibilität.** Ob dein Drucker rohe G-Code-Dateien annimmt, ob nach dem Homing die Position erhalten bleibt und ob das Verfahren mit deiner Firmware funktioniert, ist nicht zugesichert. Firmware-Updates können das Verhalten ändern.
- **Garantie und Gewährleistung:** Der Einsatz eines Druckers abseits seiner vorgesehenen Verwendung kann Herstellergarantie und Gewährleistung beeinträchtigen. Das klärst du selbst mit dem Hersteller oder Händler.
- **Fremde Inhalte:** Lade nur SVG-Dateien, an denen du die nötigen Rechte hast. Für die Inhalte, die du zeichnest, bist du selbst verantwortlich.
- **Stromausfall, Papierstau, Fehlfunktionen:** Bei jeder Auffälligkeit (Geräusche, Rutschen, falsche Bewegungen) sofort stoppen und den Drucker ausschalten.
- **Kinder und Tiere** vom laufenden Drucker fernhalten.
- **Der erzeugte G-Code ist vor dem Start eigenverantwortlich zu prüfen.** Eine Simulation in der Vorschau ersetzt keine Kontrolle.

---

## Haftungsausschluss (Nutzung auf eigene Gefahr)

1. **Keine Gewähr.** Dieses Programm und alle zugehörigen Inhalte (Software, Anleitung, Hinweise) werden unentgeltlich, „wie besehen“ („as is“) und ohne jede Zusicherung oder Gewährleistung bereitgestellt, weder ausdrücklich noch stillschweigend. Das gilt insbesondere für Richtigkeit, Vollständigkeit, Fehlerfreiheit, Eignung für einen bestimmten Zweck und Verfügbarkeit.
2. **Nutzung auf eigene Gefahr.** Die Nutzung des Programms (Zeichnen und Schneiden), das Erzeugen, Übertragen und Ausführen von G-Code sowie jede Veränderung oder zweckfremde Verwendung eines 3D-Druckers erfolgen ausschließlich auf eigene Gefahr und eigenes Risiko. Du bist allein verantwortlich dafür, den G-Code zu prüfen, deinen Drucker sicher zu betreiben und alle Sicherheitsvorkehrungen zu treffen.
3. **Haftungsbeschränkung.** Soweit gesetzlich zulässig, ist die Haftung des Autors für Schäden jeder Art ausgeschlossen, die aus der Nutzung oder Nichtnutzbarkeit des Programms oder der Anleitung entstehen. Dazu zählen insbesondere Schäden an Druckern, Zubehör, Stifthalter, Klingen und Klingenhalter, Werkstücken oder anderen Sachen, Datenverlust, Folgeschäden, entgangener Gewinn sowie Garantie- und Gewährleistungsverluste gegenüber Dritten.
4. **Gesetzliche Grenzen.** Dieser Haftungsausschluss gilt nicht, soweit das Gesetz zwingend eine Haftung vorsieht, insbesondere nicht bei Vorsatz, bei grober Fahrlässigkeit, bei der Verletzung von Leben, Körper oder Gesundheit sowie bei zwingender Haftung nach dem Produkthaftungsgesetz. Bei der unentgeltlichen Überlassung gilt im Übrigen der gesetzlich vorgesehene Haftungsmaßstab.
5. **Keine Beratung.** Die Hinweise sind allgemeine Erfahrungs- und Sicherheitshinweise und keine Fachberatung. Sie ersetzen weder die Bedienungsanleitung und Sicherheitshinweise des Druckerherstellers noch eigene Sorgfalt.
6. **Keine Verbindung zum Hersteller.** Dies ist ein privates, inoffizielles Hobbyprojekt. Es steht in keiner Verbindung zu Bambu Lab und wird von diesem weder unterstützt noch geprüft. „Bambu Lab“, „X2D“ und weitere Produktnamen sind Marken ihrer jeweiligen Inhaber und werden nur zur Beschreibung der Kompatibilität genannt.
7. **Eigene Verantwortung für Inhalte.** Für selbst geladene SVG-Dateien und die damit erzeugten Zeichnungen (z. B. Urheberrechte, Markenrechte) bist du selbst verantwortlich.
8. **Salvatorische Klausel.** Sollte eine Bestimmung dieses Haftungsausschlusses ganz oder teilweise unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.

Mit der Nutzung des Programms erklärst du dich mit diesen Bedingungen einverstanden. Wenn du nicht einverstanden bist, nutze das Programm bitte nicht.

---

## Lizenz

MIT License

Copyright (c) addicted2create

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
