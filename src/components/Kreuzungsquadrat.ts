// Logic of Kreuzungsquadrat (exercise): fill the four fields of a Punnett square for two parents with one gene each.
// Pure functions, no browser globals. A genotype is two letters, the dominant allele (capital) first: AA, Aa, aa.

export type Genotype = "AA" | "Aa" | "aa";
const GENOTYPES: Genotype[] = ["AA", "Aa", "aa"];

export interface Trait {
  /** The letter of the allele, capital for the dominant one, for example "R". */
  letter: string;
  /** The text of the dominant and the recessive trait, for example "rund" and "runzelig". */
  dominant: string;
  recessive: string;
}

export interface Props {
  /** The task text with {trait}, {p1} and {p2}. */
  task: string;
  /** The traits a task may use. */
  traits: readonly Trait[];
  /** The messages for the typical mistakes, in the order of about.mistakes. */
  mistakes: readonly string[];
  /** The message for any other wrong field, with {n} for the number of the first wrong field. */
  fieldHint?: string;
}

export interface Task {
  trait: number;
  parent1: Genotype;
  parent2: Genotype;
}

/** The four fields in reading order: row 1 column 1, row 1 column 2, row 2 column 1, row 2 column 2. */
export type Answer = Genotype[];

function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The tasks a seed may give: the typical crosses of the lesson. */
const CROSSES: [Genotype, Genotype][] = [
  ["Aa", "Aa"],
  ["AA", "aa"],
  ["Aa", "aa"],
  ["Aa", "AA"],
  ["Aa", "Aa"],
  ["aa", "Aa"],
];

export function generate(seed: number, props?: Props): Task {
  const next = random(seed);
  const cross = CROSSES[Math.floor(next() * CROSSES.length)] ?? CROSSES[0]!;
  const count = Math.max(1, props?.traits.length ?? 1);
  return { trait: Math.floor(next() * count), parent1: cross[0], parent2: cross[1] };
}

/** The genotype of a child that gets allele `a` from one parent and `b` from the other, dominant first. */
export function combine(a: string, b: string): Genotype {
  const capitals = [a, b].filter((x) => x === "A").length;
  return GENOTYPES[2 - capitals] as Genotype;
}

/** The right four fields in reading order. The columns are the alleles of parent 1, the rows those of parent 2. */
export function solution(task: Task): Answer {
  const out: Genotype[] = [];
  for (const row of [0, 1])
    for (const column of [0, 1]) out.push(combine(task.parent1[column] as string, task.parent2[row] as string));
  return out;
}

export function check(task: Task, answer: Answer): boolean {
  const right = solution(task);
  return answer.length === 4 && answer.every((g, i) => g === right[i]);
}

/** A wrong answer: every field the genotype of the first parent. */
export function wrong(task: Task): Answer {
  return [task.parent1, task.parent1, task.parent1, task.parent1];
}

/**
 * The answers of the typical mistakes, in the order of about.mistakes:
 * 1. every field filled with the genotype of parent 1 (the parents not crossed);
 * 2. every field filled with the genotype of parent 2.
 * `undefined` where the mistake gives the right answer or the answer of the first mistake.
 */
export function mistakes(task: Task): (Answer | undefined)[] {
  const right = solution(task).join();
  const one: Answer = [task.parent1, task.parent1, task.parent1, task.parent1];
  const two: Answer = [task.parent2, task.parent2, task.parent2, task.parent2];
  return [one.join() === right ? undefined : one, two.join() === right || two.join() === one.join() ? undefined : two];
}

const same = (a: Answer, b: Answer) => a.length === b.length && a.every((g, i) => g === b[i]);

export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const index = mistakes(task).findIndex((m) => m !== undefined && same(m, answer));
  if (index >= 0) return props.mistakes[index];
  const right = solution(task);
  const first = answer.findIndex((g, i) => g !== right[i]);
  return first < 0 ? undefined : props.fieldHint?.replace(/\{n\}/g, String(first + 1));
}

export const unanswered = (props: Props, _lang?: string): string =>
  props.fieldHint === undefined ? "Fülle alle vier Felder aus." : "Fülle alle vier Felder aus, dann prüfe.";

const fill = (text: string, task: Task, props: Props) => {
  const trait = props.traits[task.trait];
  const letter = trait?.letter ?? "A";
  const gene = (g: Genotype) => g.replace(/A/g, letter.toUpperCase()).replace(/a/g, letter.toLowerCase());
  return text
    .replace(/\{trait\}/g, trait === undefined ? "" : `${trait.dominant} und ${trait.recessive}`)
    .replace(/\{p1\}/g, gene(task.parent1))
    .replace(/\{p2\}/g, gene(task.parent2));
};

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  return { task: fill(props.task, task, props), solution: show(solution(task), task, props) };
}

export function template(props: Props, _lang: string): string {
  return props.task;
}

export function params(task: Task, props: Props, _lang: string): Record<string, string> {
  const trait = props.traits[task.trait];
  return {
    trait: trait === undefined ? "" : `${trait.dominant} und ${trait.recessive}`,
    p1: task.parent1,
    p2: task.parent2,
  };
}

export function show(answer: Answer, task?: Task, props?: Props, _lang?: string): string {
  const letter = (task === undefined ? undefined : props?.traits[task.trait]?.letter) ?? "A";
  return answer.map((g) => g.replace(/A/g, letter.toUpperCase()).replace(/a/g, letter.toLowerCase())).join(", ");
}

export { fill };

export const about = {
  task: "Zwei Eltern mit einem Gen und zwei Allelen (Großbuchstabe dominant, Kleinbuchstabe rezessiv) werden gekreuzt. Das Kind füllt die vier Felder eines Kreuzungsquadrats mit den Genotypen der Nachkommen aus (AA, Aa oder aa) und drückt „Prüfen“.",
  answer: "Vier Genotypen in der Reihenfolge Zeile 1 Spalte 1, Zeile 1 Spalte 2, Zeile 2 Spalte 1, Zeile 2 Spalte 2.",
  correct: "Richtig, wenn jedes Feld die Kombination aus dem Allel der Zeile und dem Allel der Spalte zeigt.",
  mistakes: [
    "Jedes Feld mit dem Genotyp des ersten Elternteils gefüllt, ohne die Allele der Eltern zu kombinieren.",
    "Jedes Feld mit dem Genotyp des zweiten Elternteils gefüllt, ohne die Allele der Eltern zu kombinieren.",
  ],
};
