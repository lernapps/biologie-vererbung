---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: explore
prePushFailures: 0
failedChecks: {}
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
- [ ] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [ ] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [ ] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [ ] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [ ] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.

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

- [ ] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [ ] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [ ] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [ ] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [ ] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [ ] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [ ] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [ ] Load skill `lernapps-explainer`.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
<!-- tasks: pattern: the one page or screen that is the pattern for the others -->
- [ ] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [ ] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
<!-- tasks: pages: the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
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
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
