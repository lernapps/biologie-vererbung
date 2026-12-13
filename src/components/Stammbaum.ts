// Logic of StammbaumAnsicht (display) and StammbaumAufgabe (exercise): invented family trees as data, laid out in
// generations, and the exercise "which mode of inheritance fits?". Pure functions, no browser globals.

export type Erbgang = "ad" | "ar" | "xr";

export interface Person {
  /** Name such as "II-1": generation in Roman numerals, then the number. */
  id: string;
  sex: "m" | "f";
  /** Shows the trait. */
  affected: boolean;
  /** The parents' ids, both or none. */
  parents?: [string, string];
}

export interface Family {
  /** The mode of inheritance that fits best. */
  erbgang: Erbgang;
  /** The trait of the invented family, for the text. */
  persons: Person[];
}

/** Three invented families. Each shows one pattern clearly. */
export const FAMILIES: Family[] = [
  {
    erbgang: "ar",
    persons: [
      { id: "I-1", sex: "m", affected: false },
      { id: "I-2", sex: "f", affected: false },
      { id: "II-1", sex: "f", affected: true, parents: ["I-1", "I-2"] },
      { id: "II-2", sex: "m", affected: false, parents: ["I-1", "I-2"] },
      { id: "II-3", sex: "f", affected: false, parents: ["I-1", "I-2"] },
      { id: "II-4", sex: "m", affected: false },
      { id: "III-1", sex: "m", affected: true, parents: ["II-3", "II-4"] },
      { id: "III-2", sex: "f", affected: false, parents: ["II-3", "II-4"] },
    ],
  },
  {
    erbgang: "ad",
    persons: [
      { id: "I-1", sex: "m", affected: true },
      { id: "I-2", sex: "f", affected: false },
      { id: "II-1", sex: "m", affected: true, parents: ["I-1", "I-2"] },
      { id: "II-2", sex: "f", affected: false, parents: ["I-1", "I-2"] },
      { id: "II-3", sex: "f", affected: true, parents: ["I-1", "I-2"] },
      { id: "II-4", sex: "m", affected: false },
      { id: "III-1", sex: "m", affected: false, parents: ["II-3", "II-4"] },
      { id: "III-2", sex: "f", affected: true, parents: ["II-3", "II-4"] },
    ],
  },
  {
    erbgang: "xr",
    persons: [
      { id: "I-1", sex: "m", affected: false },
      { id: "I-2", sex: "f", affected: false },
      { id: "II-1", sex: "m", affected: true, parents: ["I-1", "I-2"] },
      { id: "II-2", sex: "m", affected: false, parents: ["I-1", "I-2"] },
      { id: "II-3", sex: "f", affected: false, parents: ["I-1", "I-2"] },
      { id: "II-4", sex: "m", affected: false },
      { id: "III-1", sex: "m", affected: true, parents: ["II-3", "II-4"] },
      { id: "III-2", sex: "f", affected: false, parents: ["II-3", "II-4"] },
    ],
  },
  // a fourth family only for the explanation on the page, never in the exercise
  {
    erbgang: "ar",
    persons: [
      { id: "I-1", sex: "m", affected: false },
      { id: "I-2", sex: "f", affected: false },
      { id: "II-1", sex: "m", affected: false, parents: ["I-1", "I-2"] },
      { id: "II-2", sex: "f", affected: false, parents: ["I-1", "I-2"] },
      { id: "II-3", sex: "m", affected: false },
      { id: "III-1", sex: "f", affected: true, parents: ["II-2", "II-3"] },
      { id: "III-2", sex: "m", affected: false, parents: ["II-2", "II-3"] },
      { id: "III-3", sex: "f", affected: false, parents: ["II-2", "II-3"] },
    ],
  },
];

/** The first three families are for the exercise, the fourth only for the explanation. */
const EXERCISE_FAMILIES = 3;

export interface Placed {
  person: Person;
  x: number;
  y: number;
}

export interface Line {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const SPACING = 70;
const ROW = 80;
const SIZE = 22;

/** The generation of a person, from its id: "I" is 0, "II" is 1, "III" is 2. */
export const generationOf = (id: string) => (id.split("-")[0] ?? "I").length - 1;

/** Places the persons of a family: one row per generation, children below their parents, partners side by side. */
export function layout(persons: readonly Person[]): { placed: Placed[]; lines: Line[]; width: number; height: number } {
  const byId = new Map(persons.map((p) => [p.id, p]));
  const x = new Map<string, number>();
  const generations = Math.max(...persons.map((p) => generationOf(p.id))) + 1;
  // generation 0: couples side by side; children centred below the couple; married-in partners beside their spouse
  let slot = 0;
  const place = (id: string, value: number) => x.set(id, value);
  const children = (a: string, b: string) => persons.filter((p) => p.parents?.[0] === a && p.parents[1] === b);
  const couples: [string, string][] = [];
  for (const p of persons) {
    if (p.parents !== undefined && !couples.some((c) => c[0] === p.parents![0] && c[1] === p.parents![1]))
      couples.push(p.parents);
  }
  const ordered = [...couples].sort((a, b) => generationOf(a[0]) - generationOf(b[0]));
  // the first generation's couple
  for (const [a, b] of ordered) {
    const generation = generationOf(a);
    if (generation === 0) {
      place(a, slot);
      place(b, slot + 2);
      slot += 4;
    }
  }
  // children of each couple in order, then the next couples
  const done = new Set<string>();
  const row = (generation: number) => persons.filter((p) => generationOf(p.id) === generation);
  for (let g = 1; g < generations; g++) {
    let cursor = 0;
    for (const [a, b] of ordered.filter((c) => generationOf(c[0]) === g - 1)) {
      const kids = children(a, b);
      const centre = ((x.get(a) ?? 0) + (x.get(b) ?? 0)) / 2;
      const start = centre - (kids.length - 1) / 2;
      kids.forEach((k, i) => {
        const wish = Math.max(start + i, cursor);
        place(k.id, wish);
        cursor = wish + 1;
        done.add(k.id);
      });
    }
    // married-in persons (no parents): to the right of their spouse
    for (const p of row(g)) {
      if (p.parents === undefined) {
        const spouseCouple = couples.find((c) => c[0] === p.id || c[1] === p.id);
        const spouse =
          spouseCouple === undefined ? undefined : spouseCouple[0] === p.id ? spouseCouple[1] : spouseCouple[0];
        const sx = spouse === undefined ? cursor : (x.get(spouse) ?? cursor);
        place(p.id, sx + 1.5);
        cursor = Math.max(cursor, sx + 2.5);
      }
    }
  }
  const placed: Placed[] = persons.map((p) => ({
    person: p,
    x: SPACING * ((x.get(p.id) ?? 0) + 0.7),
    y: ROW * generationOf(p.id) + SIZE + 6,
  }));
  const pos = (id: string) => placed.find((q) => q.person.id === id) as Placed;
  const lines: Line[] = [];
  for (const [a, b] of couples) {
    const pa = pos(a);
    const pb = pos(b);
    lines.push({ x1: pa.x + SIZE / 2, y1: pa.y, x2: pb.x - SIZE / 2, y2: pb.y });
    const midX = (pa.x + pb.x) / 2;
    const midY = pa.y;
    const kids = children(a, b).map((k) => pos(k.id));
    const bar = midY + ROW / 2 - 6;
    lines.push({ x1: midX, y1: midY, x2: midX, y2: bar });
    const left = Math.min(midX, ...kids.map((k) => k.x));
    const right = Math.max(midX, ...kids.map((k) => k.x));
    lines.push({ x1: left, y1: bar, x2: right, y2: bar });
    for (const k of kids) lines.push({ x1: k.x, y1: bar, x2: k.x, y2: k.y - SIZE / 2 });
  }
  const width = Math.max(...placed.map((q) => q.x)) + SPACING * 0.7;
  const height = ROW * (generations - 1) + SIZE * 2 + 12;
  void byId;
  return { placed, lines, width, height };
}

export const SYMBOL = SIZE;

// ---- the exercise ------------------------------------------------------------------------------------------------

export interface Props {
  task: string;
  /** The messages for the typical mistakes, in the order of about.mistakes. */
  mistakes: readonly string[];
  /** Names of the three modes of inheritance by id. */
  names?: Record<string, string>;
}

export interface Task {
  family: number;
}

export type Answer = Erbgang;

const MODES: Erbgang[] = ["ad", "ar", "xr"];

export function generate(seed: number, _props?: Props): Task {
  return { family: seed % EXERCISE_FAMILIES };
}

export const solution = (task: Task): Answer => (FAMILIES[task.family] as Family).erbgang;
export const check = (task: Task, answer: Answer): boolean => answer === solution(task);
export const wrong = (task: Task): Answer => MODES.find((m) => m !== solution(task)) as Erbgang;

/**
 * The answers of the typical mistakes, in the order of about.mistakes: choosing autosomal dominant, autosomal recessive
 * or X-linked recessive. `undefined` for the mode that is right.
 */
export function mistakes(task: Task): (Answer | undefined)[] {
  const right = solution(task);
  return MODES.map((m) => (m === right ? undefined : m));
}

export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const index = mistakes(task).findIndex((m) => m === answer);
  return index < 0 ? undefined : props.mistakes[index];
}

export const unanswered = (_props: Props, _lang?: string): string => "Wähle einen Erbgang, dann prüfe.";

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const family = FAMILIES[task.family] as Family;
  const list = family.persons
    .map(
      (p) =>
        `${p.id} (${p.sex === "m" ? "Mann" : "Frau"}${p.affected ? ", betroffen" : ""}${p.parents ? `, Kind von ${p.parents.join(" und ")}` : ""})`,
    )
    .join("; ");
  return { task: `${props.task} Personen: ${list}.`, solution: props.names?.[solution(task)] ?? solution(task) };
}

export function template(props: Props, _lang: string): string {
  return `${props.task} Personen: {Personen}.`;
}

export function params(task: Task, _props: Props, _lang: string): Record<string, string> {
  const family = FAMILIES[task.family] as Family;
  return { Personen: family.persons.map((p) => `${p.id} ${p.sex}${p.affected ? "*" : ""}`).join(" ") };
}

export function show(answer: Answer, _task?: Task, props?: Props, _lang?: string): string {
  return props?.names?.[answer] ?? answer;
}

export const about = {
  task: "Ein erfundener Familienstammbaum über drei Generationen wird gezeigt (Quadrat Mann, Kreis Frau, ausgefüllt betroffen). Das Kind wählt den Erbgang, der am besten passt: autosomal dominant, autosomal rezessiv oder X-chromosomal rezessiv, und drückt „Prüfen“.",
  answer: "Einer der drei Erbgänge.",
  correct: "Richtig, wenn der gewählte Erbgang zum gezeigten Stammbaum passt.",
  mistakes: [
    "Autosomal dominant gewählt, obwohl der Stammbaum nicht dazu passt.",
    "Autosomal rezessiv gewählt, obwohl der Stammbaum nicht dazu passt.",
    "X-chromosomal rezessiv gewählt, obwohl der Stammbaum nicht dazu passt.",
  ],
};
