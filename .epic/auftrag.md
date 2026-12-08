# Auftrag: lernapps/apps#409

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Vererbung: vom Gen zum Merkmal

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, wie Gene über Proteine Merkmale bestimmen, nach welchen Regeln Merkmale vererbt werden, wie man Chromosomenveränderungen erkennt und wie der Mensch Gene gezielt verändert, und ich kann Fragen der Pränataldiagnostik und Gentechnik begründet beurteilen.

| | |
|---|---|
| Explainer | Strang-App `biologie/vielfalt` (Strang „Vielfalt und Veränderung von Lebewesen“) |
| Stufen | 9-10 |
| Kapitel · Bausteine | 3 · 9 |

## Didaktik
Ein **Rezeptbuch** als durchgehende Analogie: Die Chromosomen sind die Bände (je zwei von jeder Sorte, einer von der Mutter, einer vom Vater), ein Gen ist ein Rezept, Allele sind Varianten desselben Rezepts, das Protein ist das gekochte Gericht, das Merkmal das, was man am Tisch sieht. Das Bild wächst: erst wird ein Rezept gelesen (Proteinbiosynthese), dann werden Bände gemischt (Erbgänge), dann wird gezählt (Karyogramm). Wo die Karte bewerten verlangt (Gentechnik, Pränataldiagnostik), endet das Kapitel mit einem Fall und einem eigenen Urteil.

## Abgrenzung
Hier geht es um Gene, ihre Wirkung und ihre Vererbung. Nicht hier: Bau der DNA und der Chromosomen, Mitose und Meiose (#404, Strang Zellen); Mutation als Quelle der Variation in der Evolution (#408); Enzyme als Proteine (#405). Die Grenze zu #404 folgt den Strängen der Karte, nicht dem Unterricht: Wer #409 baut, beginnt mit einer Wiederholung von DNA, Chromosom und Meiose.

## Kapitel

### 1 · Vom Gen zum Merkmal (9-10)
Ich kann erklären, wie nach dem Bauplan der DNA Proteine entstehen, wie daraus Merkmale werden und wie Gentechnik Gene überträgt.

*Führt das Rezeptbuch ein: Ein Rezept wird abgeschrieben (Transkription) und in der Küche nach dem Code in eine Kette übersetzt (Translation); mit einer Code-Sonne übersetzen die Kinder selbst. Ein Beispiel führt bis zum Merkmal (Enzym für Farbstoff → Fellfarbe). Gentechnik heißt dann: ein Rezept in das Buch eines Bakteriums kleben (Insulin); Fall und Urteil zu einer Anwendung.*

Bausteine: [Proteinbiosynthese](https://lernapps.net/apps/map/biologie/c/proteinbiosynthese/) · [Vom Gen zum Merkmal](https://lernapps.net/apps/map/biologie/c/vom-gen-zum-merkmal/) · [Gentechnik](https://lernapps.net/apps/map/biologie/c/gentechnik/)

### 2 · Mendels Regeln und Familienstammbäume (9-10)
Ich kann Gen und Allel unterscheiden, Erbgänge mit den Mendelschen Regeln vorhersagen und Familienstammbäume auswerten.

*Greift das Rezeptbuch auf: Jede Zelle hat zwei Varianten eines Rezepts, eine davon setzt sich durch (dominant, rezessiv). Ein interaktives Kreuzungsquadrat; die Kinder kreuzen Erbsen wie Mendel und zählen die Verhältnisse in der Simulation. Danach werden Familienstammbäume (Rot-Grün-Schwäche, Albinismus) wie Rätsel gelöst.*

Bausteine: [Gen und Allel](https://lernapps.net/apps/map/biologie/c/gen-und-allel/) · [Mendelsche Regeln](https://lernapps.net/apps/map/biologie/c/erbgaenge/) · [Familienstammbaum](https://lernapps.net/apps/map/biologie/c/familienstammbaum/)

### 3 · Karyogramm, Trisomie 21 und Pränataldiagnostik (9-10)
Ich kann ein Karyogramm lesen, die Entstehung von Trisomie 21 erklären und Möglichkeiten und Grenzen der Pränataldiagnostik beurteilen.

*Greift das Rezeptbuch auf: Die Bände werden geordnet und gezählt (Karyogramm zum Sortieren). Ein Band zu viel entsteht, wenn sich in der Meiose ein Paar nicht trennt. Das Kapitel wechselt dann bewusst zu Fall und Urteil: Eine Familie entscheidet über eine Untersuchung; Menschen mit Trisomie 21 kommen selbst zu Wort.*

Bausteine: [Karyogramm](https://lernapps.net/apps/map/biologie/c/karyogramm/) · [Trisomie 21](https://lernapps.net/apps/map/biologie/c/trisomie-21/) · [Pränataldiagnostik](https://lernapps.net/apps/map/biologie/c/praenataldiagnostik/)

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/vielfalt`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 9 Bausteine.
- `lernapps check` meldet keine Fehler.
