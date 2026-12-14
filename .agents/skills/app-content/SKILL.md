---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Vererbung: vom Gen zum Merkmal“, Biologie, Klasse 9-10 (Welle 3 des Epics lernapps/apps#417, Issue #409). Gebaut nach `.epic/regeln.md` und `.epic/auftrag.md`; die Regeln gehen dem Issue vor. Der Plan mit allen Entscheidungen: `.vibe/plans/01-biologie-vererbung.md`.

## Curriculum

Deutschland, Sekundarstufe I, Klasse 9-10. Orientierung sind die KMK-Bildungsstandards Biologie (MSA, 2024) und die Lernlandkarte `biologie` (Strang `biologie/vielfalt`, Stufe 9-10); kein Landes-Lehrplan nötig. Nur Stufe 9-10 wird gebaut. Bau der DNA, Chromosomen, Mitose und Meiose gehören zu #404, Enzyme zu #405, Mutation in der Evolution zu #408: Sie stehen hier nur als kompakte Sammel-Wiederholung (`recap`) am Anfang eines Kapitels.

## Competencies

Ordner `src/<kapitel>/`, je eine Datei je Seite, `chapter.yaml` mit `pages` und `selfAssessment`.

- `src/vom-gen-zum-merkmal/`: `wiederholung` (recap dna-modell, proteine, enzyme, bakterienzelle) · `vom-gen-zur-mrna` und `vom-code-zum-protein` (beide `proteinbiosynthese`) · `genwirkkette` (`vom-gen-zum-merkmal`) · `gentechnik` (`gentechnik`).
- `src/mendel/`: `wiederholung` (recap meiose) · `gen-und-allel` · `erbgaenge` (Mendelsche Regeln) · `familienstammbaum`.
- `src/chromosomen-pnd/`: `wiederholung` (recap chromosomen, meiose) · `karyogramm` · `trisomie-21` · `praenataldiagnostik`.
- Der „Ich kann …“-Satz jedes Bausteins steht unverändert in `https://lernapps.net/apps/map/biologie.json`. Die Übungs-ids stehen in den Seitendateien (Abschnitt `uebung`).

## Content structure

- Jedes Kapitel: erst eine Sammel-Wiederholung `recap` (keine Übung), dann die Seiten.
- Abschnitt-ids gleich auf jeder Seite: `ziel` (Frage und Ich-kann-Satz), `einstieg` (etwas Sichtbares, verrät nichts), `erklaerung` (Bau → Aufgabe → Grund, „weil …, darum …“, mit Tabelle Teil | Bau | Aufgabe, Bild mit Legende, Definitionen), `merke`, `uebung` (vier gute Übungen, mindestens die Hälfte Anwenden, Erklären oder Deuten, mindestens eine Bau↔Funktion-Übung an einem Fall, der nicht auf der Seite steht), `ausblick`.
- Erst die ganze Erklärung, dann die Übungen. Keine Übung fragt einen Zusammenhang, den die Seite nicht vorher vollständig erklärt hat.
- Tabellen höchstens 3 Spalten. Bei 360 und 1280 px prüfen.
- Die Tabelle Teil | Bau | Funktion | Grund | Stelle | Übung wird je Seite in `.vibe/research/struktur-funktion.md` geführt; leere Zelle = Fund.

## Terminology

- Rezeptbuch-Analogie: Chromosomen = Bände (je zwei von jeder Sorte), Gen = Rezept, Allel = Variante desselben Rezepts, Protein = Gericht, Merkmal = was man am Tisch sieht. Auf der Seite `proteinbiosynthese` einmal sagen, wo der Vergleich nicht passt: Ein Rezept wird nicht abgeschrieben und zerlegt; die Zelle liest das Gen, kopiert es als mRNA und baut das Protein, das Original bleibt im Zellkern.
- Fachwörter beim ersten Vorkommen auf jeder Seite kurz erklären und ins Glossar. „Protein“ statt „Eiweiß“, „Zellatmung“ (mit f), „Merkmalsträger“. Dezimalkomma, Einheiten mit Leerzeichen (10 µm). Experiment-Wörter: Vermutung, Variable, Kontrolle, Ergebnis.
- Menschen mit Down-Syndrom; „Trisomie 21“ ist der Fachbegriff für den Chromosomensatz. Keine Wörter wie „Fehler“, „Risiko“, „leiden an“ für Menschen. Erbsenblüte „violett“ (wie Mendel). Albinismus immer als „Beispiel OCA1“. „Rezessiv“ heißt nicht „schwächer“ oder „verschwunden“. Lernende mit „du“.
- Figuren: Klasse 9b, Lehrer Herr Okafor, Lernende aus dem Pool Lena, Tarik, Mia, Ida, Karim; beim ersten Auftritt kurz einführen. Für Erbgänge und Pränataldiagnostik erfundene Familien, nicht die Figuren.

## Exercise patterns

Komponenten in `src/components/` (jeweils `.vue`, `.ts`, `.test.ts`):
- `CodeSonne` (Seite vom-code-zum-protein, Übung `sonne-uebersetzen`): mRNA zur Matrize schreiben, Aminosäuren mit der Code-Sonne lesen, jede zweite Aufgabe endet mit einem Stoppcodon; drei typische Fehler (abgeschrieben, T statt U, Matrize als Codon gelesen) mit eigener Rückmeldung, sonst Hinweis mit Nummer der Base oder des Codons. `CodeSonneAnsicht` zeigt dieselbe Sonne zum Ansehen.
- `Kreuzungsquadrat` (Seite erbgaenge, `quadrat-ausfuellen`): vier Felder mit Genotypen füllen; Spalten sind die Allele von Elternteil 1, Zeilen die von Elternteil 2; Merkmal und Buchstabe aus `traits`.
- `StammbaumAnsicht` und `StammbaumAufgabe` (Seite familienstammbaum, `stammbaum-erbgang`): drei erfundene Familien zur Übung (autosomal rezessiv, autosomal dominant, X-rezessiv), eine vierte nur zur Erklärung; Daten in `Stammbaum.ts`.
- `KaryogrammAnsicht` und `KaryogrammAufgabe` (Seite karyogramm, `karyogramm-lesen`): vier schematische Karyogramme (Frau, Mann, je mit und ohne Trisomie 21); Daten in `Karyogramm.ts`.

Blöcke: `single-choice` und `multiple-choice` mit Fehlvorstellungen als Optionen (richtige Option nie die längste, Plätze gemischt, `info` zu jeder Option), `number` mit typischen Fehlwerten in `mistakes`, `matching` mit Ablenker (`teil-aufgabe`), `ordering` (`insulin-weg`, `pku-kette`), `generated` (`nachkommen-zaehlen`). Bewerten am Fall: Gentechnik (`fakt-oder-wertung`, `tragfaehiger-grund`), Pränataldiagnostik (`tragfaehige-gruende`, `wertung-erkennen`); die App wertet das eigene Urteil nicht, nur Fakt und Wertung und die Gründe. Selbsteinschätzung je Kapitel in `chapter.yaml`.
Typische Fehler der Prüfer, die vermieden werden: richtige Option am längsten oder freundlichsten, Wörter der Frage in der richtigen Option, Regel im Aufgabentext, „immer/nie“ nur in falschen Optionen, absurde Ablenker, richtige Option meist an Platz 1.

## Figures

In `src/images/`: `rezeptbuch.svg`, `transkription.svg` (Basen A orange Kreis, T/U blau Quadrat, G grün Raute, C violett Dreieck), `genwirkkette.svg`, `nichttrennung.svg` (alle eigene Zeichnungen, Oliver Jägle, CC BY-SA 4.0, ohne Text im SVG), `translation-ribosom.svg` (Commons, Matt nach LadyofHats, gemeinfrei, deutsche Beschriftung im Bild), `zoom-leiste-nm.svg` (aus lernapps/biologie-immunsystem, abgeleitet von biologie-zelle, Stufe nm aktiv).
Beschriftung über `labelled-figure` mit Markern und Legende, nicht im Bild. Alt-Texte sagen, was zu sehen ist. Freier Platz unten rechts für das Lizenz-Abzeichen (viewBox bei Bedarf unten verlängern). Keine Fotos von Menschen. Stammbäume, Karyogramme und Code-Sonne zeichnen die Komponenten aus Daten.

## Sources

Je Fachaussage zwei geöffnete Quellen: Wikipedia plus Studyflix, DocCheck, MedlinePlus, MSD Manual, Klexikon, Lebenshilfe, BIÖG/familienplanung.de, Gendiagnostikgesetz (gesetze-im-internet.de), G-BA, Mendel 1865 (mendelweb.org), Reid & Ross 2011. Gentechnik-Rechtsstand und Zulassungen zeitlos formulieren, mit Quelle und Jahr. Nicht übernommen: Sätze aus Wikipedia, Patientenfotos.

## Adding a chapter or round

1. Kompetenz in der Karte lesen (`requires`), Seite in `src/<kapitel>/<seite>.yaml` anlegen, in `chapter.yaml` unter `pages` eintragen, Kapitel in `src/app.yaml`.
2. Struktur-Funktion-Tabelle fortführen, dann Erklärung, dann Übungen aus den Mustern.
3. Medien mit `source`, `author`, `licence`; Glossar-Wörter; `competencies:` der Seite.
   1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
4. `npx --no -- lernapps check`; Seite bei 360 und 1280 px ansehen; Lernenden- und Fachprüfer.

## Rules learned from mistakes

- `plan add` mit Backticks in doppelten Anführungszeichen führt die Shell aus: Aufgabentexte in einfachen Anführungszeichen oder ohne Backticks schreiben.
