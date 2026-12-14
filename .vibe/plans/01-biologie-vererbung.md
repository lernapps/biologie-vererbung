---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 1
failedChecks: { accessible: 1, checks-pass: 2 }
---

# Plan: biologie-vererbung, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-12. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp: `explainer`. Grund: Lernende brauchen erst Erklärungen, Bilder und Herleitungen (Bau, Funktion, Grund), danach Übungen; der Auftrag verlangt ausdrücklich einen Explainer im Format 2 mit `strand: biologie/vielfalt`. Quiz passt nicht (erst erklären), Interactive passt nicht (kein eigenes Spiel); Kreuzungsquadrat und Code-Sonne sind Komponenten im Explainer.
- `scope`: nicht gesetzt. Grund: keine `open-task`, keine eigenen Materialien der Auftraggeber; die Quellen stehen in `sources` und im Content-Guide.

## Notes

Fach Biologie, Strang `biologie/vielfalt`, Stufe 9-10 (Welle 3). Der Auftrag (`.epic/auftrag.md`, `.epic/regeln.md`) ist die Abschrift von lernapps/apps#409 und #417; die Regeln gehen dem Issue vor. Karte: https://lernapps.net/apps/map/biologie.json (gelesen).

**Bausteine nach Kapitel (Karte: place, requires)**

| Kapitel | Baustein (id) | Schritt | requires (aus anderem Explainer in *kursiv*) |
|---|---|---|---|
| 1 Vom Gen zum Merkmal | `proteinbiosynthese` | 2 | *dna-modell*, *proteine* |
| 1 | `vom-gen-zum-merkmal` | 3 | proteinbiosynthese, *enzyme* |
| 1 | `gentechnik` | 2 | *dna-modell*, *bakterienzelle* |
| 2 Mendels Regeln | `gen-und-allel` | 5 | *meiose* |
| 2 | `erbgaenge` | 6 | gen-und-allel |
| 2 | `familienstammbaum` | 7 | erbgaenge |
| 3 Karyogramm | `karyogramm` | 3 | *chromosomen* |
| 3 | `trisomie-21` | 5 | *meiose*, karyogramm |
| 3 | `praenataldiagnostik` | 6 | trisomie-21 |

Alle 9 Bausteine sind Lücken (`practisedBy` leer). Von außen gebraucht (Sammel-Wiederholung am Anfang, #404/#405, nicht nachgebaut): `dna-modell`, `proteine`, `enzyme`, `bakterienzelle` (Kapitel 1); `meiose` (Kapitel 2 und 3), `chromosomen` (Kapitel 3).
Reihenfolge nach Schritt: `karyogramm` (3) liegt auf der Karte früher als `gen-und-allel` (5); Der Auftrag stellt es ans Ende (Kapitel 3, mit Trisomie 21 und Pränataldiagnostik). Das ist erlaubt, weil `karyogramm` nur `chromosomen` braucht.

**Rahmen**: Rezeptbuch-Analogie (Chromosomen = Bände, Gen = Rezept, Allel = Variante, Protein = Gericht, Merkmal = was am Tisch zu sehen ist). Bewerten am Fall (Gentechnik, Pränataldiagnostik) mit eigenem begründetem Urteil, ohne Wertung der App; erfundene Familien, keine Fotos von Menschen mit Erkrankungen. Zoom-Leiste aus #403, Pfeilkette Proteinbiosynthese nach #405, Kreuzungsquadrat zum Ausfüllen mit generierten Aufgaben. Struktur und Funktion zuerst (Nachtrag 7), Anspruch der Übungen (Nachtrag 4), Vorhandenes vor Neuem (Nachträge 3, 6, 8).

**Wie Lernende üben** (Muster aus `lernapps-exercise-patterns`, Biologie): Proteinbiosynthese: Pfeilkette (`ordering`) und eine Code-Sonne als Komponente (Basenfolge → Aminosäuren), Fehler finden in einer Abschrift; Genwirkkette: Fall deuten (Enzym fehlt → Merkmal). Gentechnik: Bewerten am Fall (Fakt oder Wertung, dafür/dagegen). Gen und Allel: Begriffe am neuen Beispiel zuordnen (`matching`), Genotyp → Phänotyp. Erbgänge: Kreuzungsquadrat zum Ausfüllen (Komponente) und `generated` mit Zahlenverhältnissen und typischen Fehlwerten. Stammbaum: Rätsel lösen (Erbgang begründen). Karyogramm: Chromosomen sortieren (Komponente), Zahl deuten. Trisomie 21: Meiose-Fehler erklären (richtige Erklärung unter plausiblen falschen). Pränataldiagnostik: Bewerten am Fall mit eigenem Urteil.

**Figuren** (Orchestrator, 2026-12-13, für alle Apps 9-10): Klasse 9b mit Lehrer Herrn Okafor; Lernende aus dem Pool Lena, Tarik, Mia, Ida, Karim; beim ersten Auftritt kurz einführen. Fälle zu Erbgängen und Pränataldiagnostik mit erfundenen Familien, nicht mit den Figuren.

**Quellen (geöffnet)**
- Kap. 1: Wikipedia Proteinbiosynthese, Genetischer Code, Albinismus, Phenylketonurie, Plasmid, Restriktionsenzym, Insulin, Gentechnik; Studyflix (Proteinbiosynthese, Translation, Genwirkkette, Albinismus); DocCheck Flexikon (Proteinbiosynthese, Albinismus, PKU, Gentherapie); MedlinePlus (TYR, PKU); MSD Manual „Einzelgen-Defekte“; Klexikon „Gen“; Pharmazeutische Zeitung (Albinismus, Insulin); Interpharma „Klonieren“; transGEN Mais; Nobel-Pressetext Chemie 2020 (CRISPR).
- Kap. 2: Wikipedia Mendelsche Regeln, Allel, Dominanz, Stammbaumanalyse, Rückkreuzung, Punnett-Quadrat; Mendel 1865 (mendelweb.org); Reid & Ross 2011 (PMC3176118); biologie-schule.de; Klexikon Mendel; MedlinePlus (Mukoviszidose, Albinismus, Huntington, Farbsehschwäche).
- Kap. 3: Wikipedia Karyogramm, Down-Syndrom, Pränataldiagnostik; Klexikon Down-Syndrom; familienplanung.de (BIÖG) Pränataldiagnostik. Der Recherche-Agent für Kap. 3 brach wegen Nutzungsgrenze ab; ich habe nur diese Seiten selbst geöffnet.

**Gesicherte Kernaussagen** (je zwei Quellen): Transkription im Kern, Translation am Ribosom; 3 Basen = 1 Aminosäure, 64 Codons, 61 + 3 Stopp, AUG = Start; Code degeneriert, fast universell; Genwirkkette: Gen → Enzym → Stoffumsatz → Merkmal; Albinismus OCA1 (TYR, autosomal-rezessiv); Plasmid, Restriktionsenzym, Ligase; Insulin aus Bakterien; Mendels Regeln (Uniformität, Spaltung 3:1 und 1:2:1, Unabhängigkeit 9:3:3:1); Stammbaum-Kriterien; Karyogramm 22 Autosomenpaare + Gonosomen; Trisomie 21 durch Nichttrennung in Meiose I oder II, ca. 95 % freie Trisomie, Alter der Mutter ab ca. 35 erhöht.

**Offen/ungeprüft** (vor dem Schreiben der Seite öffnen): Mendels Zahlen nur in einer Quelle (mendelweb); Intermediär nur Wikipedia; Punnett nur Wikipedia; Blau-Weiß-Test und CRISPR-Anwendungen nur eine Quelle; Goldener Reis und Bt-Mais: Rechtsstand nicht aus Primärquelle, darum zeitlos formulieren; Kap. 3: Fehlgeburtsrisiko der Amniozentese, NIPT-Kassenleistung und Fehlerraten, Gendiagnostikgesetz, Lebenserwartung (Wikipedia: ca. 60 Jahre, Stand 2004), Selbstvertretung (Lebenshilfe) nicht geöffnet. Fachliche Feinheiten: Erbsenblüte „violett“ (Mendel), Albinismus „Beispiel OCA1“, weiße Erbsenblüte = Transkriptionsfaktor, nicht „Enzym fehlt“; bei X-rezessiv Frauen betroffen, wenn Vater betroffen und Mutter Überträgerin oder betroffen; Häufigkeitszahlen mit Region nennen oder weglassen.

**Fehlvorstellungen**: Gen = Merkmal; dominant = häufiger oder besser; rezessiv = verschwindet oder „schwächer“; 3:1 gilt in jeder Familie; Allel = Gen; Genotyp am Phänotyp ablesbar; rezessive Krankheit heißt kranke Eltern; Rot-Grün-Schwäche nur bei Männern; Mendel-Regeln für alle Merkmale; DNA wird zu RNA „umgewandelt“; Code-Sonne mit T statt U oder von außen nach innen gelesen.

**Bilder (Liste, Lizenz aus Commons-Metadaten, Inhalt noch nicht angesehen)**
- Kap. 1: DNA_transcription.svg (PD, NHGRI); Ribosome_mRNA_translation_de.svg (PD); Codon-Anticodon_pairing.svg (CC BY-SA 3.0, Yikrazuul); Aminoacids_table.svg (PD, Mouagip); Genwirkkette.png (CC BY-SA 4.0, Sciencia58); Phenylalaninstoffwechsel.svg (CC0, J. Schneider); Example_plasmid.svg (CC BY-SA 3.0, M. Manske); EcoRI_restriction_enzyme_recognition_site.svg (PD, B. Derksen); Goldhamster_Albino.jpg (CC BY-SA 4.0, Testet95) für Albinismus am Tier; CRISPR_overview_-_de.svg (PD, Kaidor). Nicht nehmen: Patientenfotos (Albinismus, PKU).
- Kap. 2: Gregor_Mendel.png (PD); Mendel-flowers.jpg (CC BY-SA 3.0, S. Metzing-Blau); Dominant-rezessive_Vererbung_P_-_F1_-_F2.png, Uniformitätsregel_-_dominant-rezessive_Vererbung.png, Intermediäre_Vererbung_P_-_F1_-_F2.png (CC0, Sciencia58); Mendel-Genetik_Rückkreuzung.jpg (CC0); Stammbaumanalyse_1 bis 3.png (CC0, Geo-Science-International); Gonosomal_rezessiver_Erbgang.png (CC BY-SA 4.0, Sciencia58); Autodominant_01.png (CC BY-SA 3.0, Kuebi); Gregor_Mendel_-_characteristics_of_pea_plants_-_english.png (CC0, englisch beschriftet). Nicht nehmen: Erbgang_Bluterkrankheit.svg (nur GFDL).
- Kap. 3: noch nicht recherchiert (Karyogramm Mensch, Nichttrennung, Amniozentese-Schema) — **Lücke**.
- Lücken insgesamt: Code-Sonne (Commons zeigt nur Tabellen), Gentechnik-Schema Insulin → Plasmid → Bakterium, Erbsenpflanze, Symbol-Legende Stammbaum auf Deutsch, NIH BioArt/Servier ungeprüft. Fable zeichnet nur, was nach Prüfung fehlt (Code-Sonne als Komponente, Gentechnik-Kette, Kreuzungsquadrat sind ohnehin Komponenten).

**Zoom-Leiste**: Im Muster `biologie-zelle` ist die Komponente `MikroskopZoom` ein virtuelles Mikroskop. Eine eigene Größenleiste (nm-Farbe #1A7F54) für Zelle → Kern → Chromosom → DNA → Gen baue ich neu; Herkunft nenne ich im Dateikopf.

**Seiten (eine Kompetenz je Seite; Voraussetzungen von außen in Klammern)**
- Kapitel 1 `vom-gen-zum-merkmal`: Sammel-Wiederholung `recap` (dna-modell, proteine, enzyme, bakterienzelle) → Seite `proteinbiosynthese` (dna-modell, proteine) → Seite `genwirkkette` = Baustein `vom-gen-zum-merkmal` (enzyme) → Seite `gentechnik` (dna-modell, bakterienzelle).
- Kapitel 2 `mendel`: Sammel-Wiederholung `recap` (meiose) → `gen-und-allel` (meiose) → `erbgaenge` → `familienstammbaum`.
- Kapitel 3 `chromosomen-pnd`: Sammel-Wiederholung `recap` (chromosomen, meiose) → `karyogramm` (chromosomen) → `trisomie-21` (meiose) → `praenataldiagnostik`.
Alle Seitenreihenfolgen folgen `requires`. Kein `ahead` nötig.

**Weg und Fehlvorstellung je Kompetenz**
- `proteinbiosynthese`: Lernende schreiben selbst ab (DNA → mRNA, Basenpaarung mit U) und übersetzen mit der Code-Sonne (Komponente); fängt „DNA wird zu RNA umgewandelt“, T statt U, Sonne falsch herum gelesen.
- `vom-gen-zum-merkmal`: Sie verfolgen eine Kette (Gen → Enzym → Stoff → Merkmal) und sagen voraus, was bei Ausfall eines Schritts staut; fängt „ein Gen = ein Merkmal“ und „rezessiv = kein Protein“.
- `gentechnik`: Sie bringen die Schritte (Schneiden, Einsetzen, Kleben, Vermehren) in Reihenfolge und bewerten einen Fall mit Gründen (Fakt oder Wertung); fängt „GV-Essen verändert die eigenen Gene“ und Vermischung von Fakt und Meinung.
- `gen-und-allel`: Sie ordnen Begriffe an einem neuen Beispiel zu und bestimmen Genotyp ↔ Phänotyp; fängt „Allel = Gen“, „dominant = häufiger“.
- `erbgaenge`: Sie füllen das Kreuzungsquadrat selbst aus und lösen generierte Aufgaben mit Verhältnissen; fängt „3:1 gilt in jeder Familie“, „rezessive Merkmale verschwinden“.
- `familienstammbaum`: Sie schließen aus einem Stammbaum auf den Erbgang und begründen; fängt „kranke Eltern nötig“, „Rot-Grün-Schwäche nur Männer“.
- `karyogramm`: Sie sortieren Chromosomen zu Paaren und zählen; fängt die Verwechslung von 46 Chromosomen mit 46 Paaren und „Gonosomen sind keine Paare“.
- `trisomie-21`: Sie zeichnen/wählen die Verteilung in Meiose I/II nach und leiten die Zellen mit 24 und 22 Chromosomen ab; fängt „durch die Eltern verursacht“ und „durch Vererbung in der Familie“.
- `praenataldiagnostik`: Sie wägen am erfundenen Fall Methoden nach Aussagekraft und Risiko ab und urteilen mit Gründen; fängt „Test ist sicher“, „Befund = Diagnose“.

**Umfang**: Drin: 9 Bausteine in 3 Kapiteln, je Kapitel eine Sammel-Wiederholung; monohybrider Erbgang voll, Dihybrid (Unabhängigkeitsregel) kurz und nur als Verhältnis 9:3:3:1; intermediär und kodominant kurz; Stammbäume autosomal dominant/rezessiv und X-rezessiv; Gentechnik am Insulin (Plasmid, Schere, Kleber) und je ein Bewertungsfall; CRISPR und Gentherapie nur ein Absatz. Draußen: Bau der DNA, Mitose, Meiose (#404); Mutation und Evolution (#408); Enzyme (#405); Y-chromosomale Vererbung; polygene Merkmale nur als Hinweis auf die Grenze der Regeln; Keimbahn-Eingriffe am Menschen als Thema. Datenbereich: sieben Mendel-Merkmale der Erbse mit Originalzahlen (Mendel 1865); Codetabelle vollständig (64 Codons, Standardcode). Sprache: nur Deutsch (Regeln Abschnitt 2). Keine Fotos von Menschen mit Erkrankungen; erfundene Familien.

**Kapitel 3 nachrecherchiert (geöffnet, 2026-12-13)**: familienplanung.de/BIÖG „Fruchtwasser-Untersuchung“ (bis zu 10 von 1000 Frauen Fehlgeburt nach der Untersuchung; sehr sichere Ergebnisse; Trisomie 21 nachweisbar; Beratung vorher) und „Pränataldiagnostik“ (NIPT nicht allgemein empfohlen, abwägen); Gendiagnostikgesetz §15 (gesetze-im-internet.de: vorgeburtliche Untersuchung nur zu medizinischen Zwecken, Beratung vor und nach dem Ergebnis, Hinweis auf Beratungsanspruch nach § 2 SchKG; Geschlecht erst nach der 12. Woche mit Einwilligung; keine Untersuchung auf Krankheiten, die erst nach dem 18. Lebensjahr ausbrechen); G-BA (Suchergebnis, Seite „FAQ zum NIPT auf Trisomien“ nicht selbst geöffnet): NIPT auf Trisomie 13, 18, 21 ist Kassenleistung, wenn sich ein Hinweis ergibt oder Schwangere und Ärztin/Arzt gemeinsam die Notwendigkeit sehen, keine Routine, Versicherteninformation Pflicht, Spezifität mindestens 99 %; das Datum des Inkrafttretens ist nicht belegt und wird nicht genannt (**ungeprüft: G-BA-Seite selbst öffnen vor dem Schreiben**). Lebenshilfe „Down-Syndrom einfach erklärt“ (Leichte Sprache: Chromosom 21 dreifach; sprechen, lesen, schreiben lernen, oft fast selbständig leben, Menschen verschieden); Ohrenkuss (Magazin von Menschen mit Down-Syndrom) als Stimme, Titelseite geöffnet, kein Zitat übernommen. Klexikon „Down-Syndrom“ geöffnet. Wikipedia Down-Syndrom: ca. 95 % freie Trisomie, Prävalenz 1:500 bis 1:800, Lebenserwartung heute deutlich höher (60 Jahre, Stand 2004, nicht als aktuelle Zahl nennen).

**Prüfer über die ganze App (Lernende Klasse 9 und Fachprüfer, je mit Nachtrag 4 und 7)**: Funde und Änderungen.
- Fach: Standardcode (alle 64 Codons), Kreuzungsquadrat, Mendel-Zahlen, Nichttrennung bestätigt. Geändert: NIPT-Kassenleistung genauer (Bedingung „unzumutbare Belastung“, G-BA), Fehlgeburtsrisiko mit Quelle BIÖG und Hinweis auf niedrigere Werte, Lebenserwartung ohne Jahreszahlen (nur Wikipedia), freie Trisomie „die meisten“ statt 95 %, GenDG-Satz auf genetische Untersuchungen eingegrenzt, Sensitivität ergänzt, Zentromer und „grob von groß nach klein“, Quellenliste der App um alle genannten Quellen erweitert, Gentechnik-Übung ausgewogen (zwei richtige Begründungen, eine dafür, eine dagegen).
- Lernende: Stammbäume umgezeichnet (verheiratete Person rechts außen), vierte Familie nur für die Erklärung, Übung nur mit drei anderen; Erklärung „autosomal“ und „X-chromosomal“ ergänzt; „gesund“ durch „ohne das Merkmal“ in den Kriterien; Sprache auf den sensiblen Seiten (drittes Chromosom 21 statt „zu viel“, „brauchen oft mehr Zeit“, „Besonderheiten der Organe“, Schwangerschaftsabbruch sachlich genannt, Beratung); Komponente zeigt die Lösung mit dem Buchstaben der Aufgabe; Antibiotikum, Nährboden, Kolonie erklärt; Codon vor Anticodon erklärt; richtige Option nie die längste, Plätze 4/6/5/4 gemischt (Skript).
- Offen gelassen (Entscheidung): Wiederholungs-Selbsttests bleiben Wiedergabe (recap, nicht Teil der Übungsquote); Unabhängigkeitsregel (9:3:3:1) nur genannt, nicht geübt; Sonne am Handy breiter als der Bildschirm (Hinweis „wische seitlich“); Ordering-Layout bei 360 px und Link-Text der Wiederholungsseiten (Lernlandkarten-IDs) sind Runtime, an Orchestrator gemeldet.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja, weiter so. Kapitel 3 jetzt nachholen (G-BA, Gendiagnostikgesetz, familienplanung.de, Lebenshilfe/Selbstvertretung). Kap. 3 am Ende ok. Größenleiste aus biologie-zelle src/images/zoom-leiste-*.svg mit nm aktivieren, nicht neu bauen. Trisomie 21 und PND behutsam, Menschen mit eigener Stimme, keine Fotos. Gentechnik zeitlos mit Quelle und Jahr.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: (Orchestrator, Auftrag #409) „Ich verstehe, wie Gene über Proteine Merkmale bestimmen, nach welchen Regeln Merkmale vererbt werden, wie man Chromosomenveränderungen erkennt und wie der Mensch Gene gezielt verändert, und ich kann Fragen der Pränataldiagnostik und Gentechnik begründet beurteilen.“ Rezeptbuch als durchgehende Analogie.
- Learners: (Orchestrator) Biologie, Klasse 9-10, 14 bis 16 Jahre. Vorwissen aus #404 (DNA, Chromosomen, Zellteilung) wird kompakt wiederholt.
- Model and focus: (Orchestrator) Muster: lernapps/biologie-koerper, -pflanzen, -zelle, -sexualitaet (Branch `work`). Wichtig: Struktur und Funktion zuerst, anspruchsvolle Übungen, Kreuzungsquadrat zum Ausfüllen, Code-Sonne, Bewerten am Fall.
- Hurdles: (Orchestrator/Regeln) Fehlvorstellungen in den Übungen als falsche Optionen; typische Fehler im Kreuzungsquadrat (Genotyp mit Phänotyp verwechselt, dominant = häufiger, Verhältnis 3:1 gilt für jede Familie).
- Content: (Orchestrator) ich schreibe aus geöffneten Quellen; Bilder zuerst frei lizenziert, Fable nur für Fehlendes.
- Amount: (Orchestrator) Welle 3: 3 Kapitel, 9 Bausteine, Stufe 9-10. Höhere/niedrigere Stufen nicht.
- Languages: (Regeln Abschnitt 2) nur Deutsch, einfache Sprache, du-Anrede.
- Look and feel: fixed by the archetype (Look der Runtime). Zoom-Leiste nm in #1A7F54.
- Terms: (Auftrag) Rezeptbuch-Wörter: Band = Chromosom, Rezept = Gen, Variante = Allel, Gericht = Protein, am Tisch sichtbar = Merkmal. Experiment-Wörter: Vermutung, Variable, Kontrolle, Ergebnis.
- Finding the app: (Guess) Vererbung, Gene, Mendel, Kreuzungsschema, Stammbaum, Trisomie 21, Gentechnik, Pränataldiagnostik, Klasse 9 10.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja, bestätigt. Rezeptbuch gut, einmal sagen wo der Vergleich nicht passt. Musterseite proteinbiosynthese, verständlich ohne #404 (Wiederholung davor). trisomie-21 und praenataldiagnostik vor Veröffentlichen einzeln mit Screenshot-Pfad melden. G-BA-Seite vor dem Schreiben öffnen.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- archetype: content-method -->

**Aufbau jeder Seite** (Abschnitt-ids gleich): `ziel` (Frage und Ich-kann-Satz) · `einstieg` (etwas Sichtbares, ohne Lösung) · `erklaerung` (Bau → Aufgabe → Grund, Tabelle Teil | Bau | Aufgabe, Bild mit Legende, Definitionen) · `merke` · `uebung` (4 gute, mindestens die Hälfte Anwenden/Deuten, mindestens eine Bau↔Funktion-Übung an einem neuen Fall) · `ausblick`. Kapitel beginnen mit einer Sammel-Wiederholung `recap`. Rezeptbuch-Bild wächst: Kap. 1 Rezept lesen, Kap. 2 Bände mischen, Kap. 3 Bände zählen.

**Figuren**: Klasse 9b, Herr Okafor, Lernende aus Lena, Tarik, Mia, Ida, Karim; erfundene Familien für Erbgänge und Pränataldiagnostik.

**Engagement je Seite (Opening / Change / Reward / Story)**
- proteinbiosynthese: Erst selbst ein kurzes Rezept (Basenfolge) abschreiben (Mini-Übung in der Komponente) / Pfeilkette Gen → mRNA → Protein, Code-Sonne / am Ende ein Satz „Ich habe ein Protein gebaut“ / Tarik fragt, warum die Küche das Buch nicht mitnehmen darf.
- genwirkkette: Fall Albinismus (Maus, Hamster) deuten / Kette mit Ausfall / Vorhersage / Ida.
- gentechnik: Insulin-Weg als Kette / Bewerten am Fall (erfundene Anbau-Entscheidung) / Urteil mit Gründen / Herr Okafor lässt Pro und Kontra sammeln.
- gen-und-allel, erbgaenge, familienstammbaum: Erbsen wie Mendel; Kreuzungsquadrat zum Ausfüllen; Zahlenaufgaben generiert; Stammbaum als Rätsel.
- karyogramm: Chromosomen in Paare sortieren; Zahl deuten.
- trisomie-21: Meiose-Fehler in zwei Schritten nachvollziehen; Aussagen von Menschen mit Down-Syndrom (Quelle) neben der Fachsprache.
- praenataldiagnostik: Fall einer erfundenen Familie; Fakten mit Quelle, dann eigenes Urteil.

**Muster (Name · Kompetenzart · Form · Beispiel · Daten)**
- *Kette ordnen* · Prozess · `ordering` · Schritte der Proteinbiosynthese · inline.
- *Code-Sonne* · übersetzen · Komponente `CodeSonne` (Basenfolge eingeben/auswählen → Aminosäuren; Fehler wie T statt U werden erklärt) + `generated` Aufgabe aus Datei · `src/data/codons.yaml` (64 Codons).
- *Genwirkkette deuten* · erklären · `single-choice` mit Fehlvorstellungen und `ordering` mit Folgen · Albinismus-OCA1, PKU.
- *Bewerten am Fall* · bewerten · `multiple-choice` „Fakt oder Wertung?“ + `single-choice` Begründung wählen · Fall Gentechnik, Fall PND; die App wertet das Urteil nicht, sie prüft die Zuordnung Fakt/Wertung.
- *Kreuzungsquadrat* · vorhersagen · Komponente `Kreuzungsquadrat` (Genotypen ausfüllen; typische Fehler: Allele vertauscht, Verhältnis falsch gezählt) + `generated` Zahlenaufgabe (Anzahl Nachkommen mit Merkmal bei n Kindern) · `src/data/erbsen.yaml` (sieben Merkmale, Mendels Zahlen).
- *Mendel-Zählen* · Daten deuten · `table` + `number` (Verhältnis runden, typische Fehlwerte) .
- *Stammbaum lesen* · schließen · `labelled-figure` (Stammbaum als Bild, erfundene Familien) + `single-choice` Erbgang mit Begründung (Gründe als Optionen).
- *Karyogramm sortieren* · ordnen · Komponente `KaryogrammSortieren` (Chromosomen den Paaren zuordnen, Zählen) mit `nojs`-Text; Bild als Zeichnung.
- *Meiose-Fehler* · erklären · `ordering` + `single-choice` (Gameten 24/22).
- Größenleiste: SVG `zoom-leiste-*.svg` aus biologie-zelle (nm aktiviert), als Bild auf Kap. 1 und 3.

**Bilder**: zuerst die Bilderliste (Notes); Beschriftung über `labelled-figure`. Von Fable nur: Code-Sonne (als SVG unter der Komponente), Kette Insulin-Gentechnik, Karyogramm Mensch (falls kein freies findet). Rechtsstand Bt-Mais/Goldener Reis zeitlos.

**Datendateien**: `src/data/codons.yaml`, `src/data/erbsen.yaml`. **Ein späteres Kapitel anfügen**: neue Seite mit `competencies`, Muster aus dieser Liste, Komponenten kopieren, Übungstabelle (Teil | Bau | Funktion | Grund | Stelle | Übung) in `.vibe/research/struktur-funktion.md` fortführen.

**Übungs-Prüfung**: pro Übung `examples` (accepted/rejected); Property-Skript über alle Antworten; Nachtrag 4 (richtige Option nicht die längste, Optionen gleich lang, Platz gemischt).

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite (Kap. 1): Seite komplett mit Sammel-Wiederholung des Kapitels, Rezeptbuch-Einstieg, Bau/Aufgabe/Grund-Tabelle, Pfeilkette, Komponente CodeSonne mit Test, generated Aufgabe, 4 Übungen; Bilder und Nachweis; , , Struktur-Funktion-Tabelle. Zeigt: Rezept lesen und übersetzen.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, das Muster gilt. Änderungen vor dem Weiterbauen: (1) Seite teilen in 'Vom Gen zur mRNA' und 'Vom Code zum Protein', beide proteinbiosynthese, je unter ca. 600 Wörtern mit eigenen Übungen. (2) Aufgabe in der Komponente mit Stoppcodon. (3) Zoom-Leiste nm aus lernapps/biologie-immunsystem work übernehmen, Herkunft nennen. Nach der Teilung Fachprüfer nur über die Übungen beider Seiten, dann weiter.
- [x] Seite (Kap. 1): Genwirkkette Gen → Enzym → Merkmal an OCA1/PKU, dominant/rezessiv auf Protein-Ebene, Übungen mit Ausfall-Vorhersage.
- [x] Seite (Kap. 1): Insulin-Weg (Plasmid, Schere, Kleber, Bakterium), Zeitleiste/Kette, Bewerten am erfundenen Fall (Fakt oder Wertung, eigenes Urteil).
- [x] Seite genwirkkette (Kapitel 1, ersetzt die versehentlich abgehakte Aufgabe): Gen, Enzym, Merkmal an OCA1 und PKU, dominant und rezessiv auf Protein-Ebene, Übungen mit Ausfall-Vorhersage.
- [x] Kapitel 2 : Sammel-Wiederholung (Meiose) und Seite (Begriffe am neuen Beispiel, Rezept-Analogie).
- [x] Seite (Kap. 2): Komponente Kreuzungsquadrat zum Ausfüllen mit Fehlererklärung, generated Zahlenaufgaben, Mendel-Daten, Test-/Rückkreuzung kurz.
- [x] Seite (Kap. 2): Stammbaum-Symbole, Kriterien, erfundene Familien als Rätsel (autosomal dominant/rezessiv, X-rezessiv).
- [x] Kapitel 3 : Sammel-Wiederholung (Chromosomen, Meiose) und Seite (Komponente KaryogrammSortieren, Zahl deuten).
- [x] Seite familienstammbaum (Kapitel 2, nachgetragen): Symbole, Kriterien, erfundene Familien, Komponenten StammbaumAnsicht und StammbaumAufgabe.
- [x] Seite (Kap. 3): Meiose-Fehler Schritt für Schritt, Folgen sachlich, Stimmen von Menschen mit Down-Syndrom (Quelle), Sprache nach Orchestrator.
- [x] Seite (Kap. 3): Methoden (invasiv, nicht-invasiv), Möglichkeiten und Grenzen, Recht auf Nichtwissen, Beratung, Bewerten am erfundenen Fall; vorher G-BA-Seite öffnen.
- [x] Selbsteinschätzung je Kapitel (), Medienübersicht, Glossar, README, LICENSE (Oliver Jägle), LICENSE-CONTENT.md.
- [x] Prüfer: Lernende () und Fachprüfer () über die ganze App mit den Fragen aus Nachtrag 4 und 7, Funde im PR; Property-Skript über alle Antworten.
<!-- tasks: pages (10 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator): Ja, veröffentlichen
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
title: "Vererbung: vom Gen zum Merkmal"
subject: biologie
strand: biologie/vielfalt
grades: [9, 10]
summary: "Wie bestimmen Gene über Proteine Merkmale? Du liest ein Rezept der DNA, übersetzt mit der Code-Sonne, kreuzt Erbsen wie Mendel, wertest Familienstammbäume aus, zählst Chromosomen und wägst Gentechnik und Pränataldiagnostik an erfundenen Fällen ab."
url: http://lernapps.net/biologie-vererbung/
creator:
  name: Oliver Jägle
source: https://github.com/lernapps/biologie-vererbung
commit: "0000000000000000000000000000000000000000" # Platzhalter, wird beim Eintragen durch den Commit auf main ersetzt
keywords:
  - Vererbung
  - Gene
  - Proteinbiosynthese
  - Code-Sonne
  - Mendel
  - Kreuzungsquadrat
  - Stammbaum
  - Karyogramm
  - Trisomie 21
  - Gentechnik
  - Pränataldiagnostik
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Explore, Plan, Code und Commit bis zum Checkpoint „Veröffentlichen“ (Vorschau-PR grün, Ja des Menschen über den Orchestrator). Checkpoints: Recherche, Plan, Musterseite, Veröffentlichen bestanden. Veröffentlichung auf `main`, Katalogeintrag und Schließen des Issues machen Mensch und Orchestrator.

### Creator turns after the plan

3 Antworten des Orchestrators nach dem Plan: (1) Musterseite bestätigt, mit Teilung in zwei Seiten, Stoppcodon, nm-Leiste aus dem Schwesterrepo; (2) Hinweis auf die fertige nm-Leiste; (3) Ja zum Veröffentlichen. Dazu zwei Prüfer-Runden über die App (Lernende, Fach).

### Where I had to guess

- (guess) Suchwörter für den Katalog.
- (guess) Karyogramm-Übung als Zählen und Geschlecht ablesen statt Chromosomen zu ziehen; Grund: Tastatur und Handy, Aufwand.
- (guess) Stammbaum und Karyogramm aus Daten gezeichnet (Komponente) statt als Bilder; Grund: keine freien deutschen Vorlagen, Wikimedia drosselte.
- (guess) Freie Bilder nur für das Ribosom (Commons, Lizenz über Web-Fetch-Agent geprüft); Rezeptbuch, Transkription, Genwirkkette, Nichttrennung zeichnete ein Fable-Agent, weil keine freie deutsche Vorlage gefunden wurde.
- Kapitel-3-Recherche: Der erste Agent brach wegen der Nutzungsgrenze ab, ich habe die Quellen danach selbst geöffnet. Ungeprüft bleiben das G-BA-Fehlgeburtsrisiko und die Lebenserwartung (nur Wikipedia).
- Fehler von mir: Zweimal habe ich eine Plan-Aufgabe mit `plan done` vor ihrer Erledigung abgehakt (genwirkkette, familienstammbaum) und als neue Aufgabe nachgetragen; `plan add` mit Backticks in doppelten Anführungszeichen führte die Shell aus und verschluckte Seiten-ids.
- Plattform-Funde, nicht selbst behoben: `ordering` bei 360 px sehr schmal; Linktexte der Wiederholungsseiten zeigen Lernlandkarten-IDs.
