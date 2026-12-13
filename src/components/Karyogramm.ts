// Logic of KaryogrammAnsicht (display) and KaryogrammAufgabe (exercise): schematic human karyograms as data, laid out as
// rods in rows, and the exercise "count the chromosomes and read the sex". Pure functions, no browser globals.

export interface Slot {
  /** "1" to "22", "X" or "Y". */
  name: string;
  /** How many chromosomes of this kind the cell has: 2 normally, 3 for a trisomy, 1 for the sex chromosomes of a man. */
  copies: number;
}

export interface Karyotype {
  sex: "f" | "m";
  slots: Slot[];
}

const autosomes = (extra: Record<string, number> = {}): Slot[] =>
  Array.from({ length: 22 }, (_, i) => ({ name: String(i + 1), copies: extra[String(i + 1)] ?? 2 }));

export const KARYOTYPES: Karyotype[] = [
  { sex: "f", slots: [...autosomes(), { name: "X", copies: 2 }] },
  { sex: "m", slots: [...autosomes(), { name: "X", copies: 1 }, { name: "Y", copies: 1 }] },
  { sex: "f", slots: [...autosomes({ "21": 3 }), { name: "X", copies: 2 }] },
  { sex: "m", slots: [...autosomes({ "21": 3 }), { name: "X", copies: 1 }, { name: "Y", copies: 1 }] },
];

export const total = (k: Karyotype) => k.slots.reduce((sum, s) => sum + s.copies, 0);

export interface Rod {
  x: number;
  y: number;
  height: number;
  /** Where the centromere sits, from the top of the rod. */
  waist: number;
}

export interface PlacedSlot {
  name: string;
  /** Centre of the label. */
  labelX: number;
  labelY: number;
  rods: Rod[];
}

const COLUMN = 30;
const PER_ROW = 12;
const ROW = 96;
const WIDTH = 6;

/** The length of a chromosome by its name: long for 1, short for 21 and 22, X in between, Y short. */
export function lengthOf(name: string): number {
  if (name === "X") return 56;
  if (name === "Y") return 26;
  return Math.round(66 - Number(name) * 2);
}

/** The position of the centromere as a share of the length: some chromosomes are metacentric, some are not. */
export function centromereOf(name: string): number {
  const middle = ["1", "3", "16", "19", "20", "X"];
  if (middle.includes(name)) return 0.5;
  if (["13", "14", "15", "21", "22", "Y"].includes(name)) return 0.25;
  return 0.35;
}

export function layout(k: Karyotype): { placed: PlacedSlot[]; width: number; height: number } {
  const placed = k.slots.map((slot, index) => {
    const row = Math.floor(index / PER_ROW);
    const column = index % PER_ROW;
    const height = lengthOf(slot.name);
    const centre = COLUMN * (column + 0.5);
    const rodsWidth = slot.copies * WIDTH + (slot.copies - 1) * 3;
    const top = row * ROW + 6 + (68 - height);
    const rods: Rod[] = Array.from({ length: slot.copies }, (_, i) => ({
      x: centre - rodsWidth / 2 + i * (WIDTH + 3),
      y: top,
      height,
      waist: Math.round(height * centromereOf(slot.name)),
    }));
    return { name: slot.name, labelX: centre, labelY: row * ROW + 84, rods };
  });
  const rows = Math.ceil(k.slots.length / PER_ROW);
  return { placed, width: COLUMN * PER_ROW, height: rows * ROW };
}

export const ROD_WIDTH = WIDTH;

// ---- the exercise ------------------------------------------------------------------------------------------------

export interface Props {
  task: string;
  /** The message when the learner counted the pairs instead of the chromosomes. */
  pairsMessage: string;
  /** The message when the count is right but the sex is wrong. */
  sexMessage: string;
  /** The message for any other wrong count. */
  countMessage: string;
}

export interface Task {
  karyotype: number;
}

export interface Answer {
  count: number;
  sex: "f" | "m";
}

export function generate(seed: number, _props?: Props): Task {
  return { karyotype: seed % KARYOTYPES.length };
}

const of = (task: Task) => KARYOTYPES[task.karyotype] as Karyotype;

export const solution = (task: Task): Answer => ({ count: total(of(task)), sex: of(task).sex });
export const check = (task: Task, answer: Answer): boolean =>
  answer.count === total(of(task)) && answer.sex === of(task).sex;
export const wrong = (task: Task): Answer => ({ count: 23, sex: of(task).sex });

/** The answers of the typical mistakes: counting the 23 slots (pairs), and the wrong sex with the right count. */
export function mistakes(task: Task): Answer[] {
  const k = of(task);
  return [
    { count: k.slots.length, sex: k.sex },
    { count: total(k), sex: k.sex === "f" ? "m" : "f" },
  ];
}

export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const k = of(task);
  if (answer.count === k.slots.length) return props.pairsMessage;
  if (answer.count === total(k) && answer.sex !== k.sex) return props.sexMessage;
  return props.countMessage;
}

export const unanswered = (_props: Props, _lang?: string): string =>
  "Wähle die Zahl der Chromosomen und das Geschlecht, dann prüfe.";

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const k = of(task);
  const text = k.slots.map((s) => `${s.name}: ${s.copies}`).join(", ");
  return { task: `${props.task} Chromosomen je Nummer: ${text}.`, solution: show(solution(task)) };
}

export function template(props: Props, _lang: string): string {
  return `${props.task} Chromosomen je Nummer: {Chromosomen}.`;
}

export function params(task: Task, _props: Props, _lang: string): Record<string, string> {
  return {
    Chromosomen: of(task)
      .slots.map((s) => `${s.name}×${s.copies}`)
      .join(" "),
  };
}

export function show(answer: Answer, _task?: Task, _props?: Props, _lang?: string): string {
  return `${answer.count} Chromosomen, ${answer.sex === "f" ? "weiblich" : "männlich"}`;
}

export const about = {
  task: "Ein schematisches Karyogramm eines Menschen wird gezeigt: 22 Nummern mit je einem Paar und die Geschlechtschromosomen X und Y, in einem Fall mit drei Chromosomen 21. Das Kind zählt die Chromosomen, liest das Geschlecht ab und drückt „Prüfen“.",
  answer: "Die Zahl aller Chromosomen und das Geschlecht, weiblich oder männlich.",
  correct:
    "Richtig, wenn die Zahl aller einzelnen Chromosomen stimmt und das Geschlecht zu den Geschlechtschromosomen passt (XX weiblich, XY männlich).",
  mistakes: [
    "Die Paare statt der Chromosomen gezählt (23).",
    "Die Chromosomen richtig gezählt, aber das Geschlecht verwechselt.",
  ],
};
