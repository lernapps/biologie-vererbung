// Logic of CodeSonne (exercise) and CodeSonneAnsicht (display): the genetic code as a sun, and the task "write the
// mRNA of a short template strand, then read the amino acids". Pure functions, no browser globals.
// The standard code: bases in the order U, C, A, G, one-letter codes of the amino acids, "*" is a stop codon.

export const BASES = ["U", "C", "A", "G"] as const;
// 64 codons in the order of the first, second, third base (U, C, A, G each)
const TABLE = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";

export const AMINO: Record<string, { code3: string; name: string }> = {
  "*": { code3: "Stopp", name: "Stoppcodon, keine Aminosäure" },
  F: { code3: "Phe", name: "Phenylalanin" },
  L: { code3: "Leu", name: "Leucin" },
  S: { code3: "Ser", name: "Serin" },
  Y: { code3: "Tyr", name: "Tyrosin" },
  C: { code3: "Cys", name: "Cystein" },
  W: { code3: "Trp", name: "Tryptophan" },
  P: { code3: "Pro", name: "Prolin" },
  H: { code3: "His", name: "Histidin" },
  Q: { code3: "Gln", name: "Glutamin" },
  R: { code3: "Arg", name: "Arginin" },
  I: { code3: "Ile", name: "Isoleucin" },
  M: { code3: "Met", name: "Methionin" },
  T: { code3: "Thr", name: "Threonin" },
  N: { code3: "Asn", name: "Asparagin" },
  K: { code3: "Lys", name: "Lysin" },
  V: { code3: "Val", name: "Valin" },
  A: { code3: "Ala", name: "Alanin" },
  D: { code3: "Asp", name: "Asparaginsäure" },
  E: { code3: "Glu", name: "Glutaminsäure" },
  G: { code3: "Gly", name: "Glycin" },
};

/** The amino acid (one letter) of an mRNA codon such as "AUG"; "*" for a stop codon; undefined for anything else. */
export function translateCodon(codon: string): string | undefined {
  if (!/^[UCAG]{3}$/.test(codon)) return undefined;
  const index = [...codon].reduce((sum, base) => sum * 4 + BASES.indexOf(base as (typeof BASES)[number]), 0);
  return TABLE[index];
}

/** The mRNA codon that pairs with a template triplet: A-U, T-A, G-C, C-G. */
export function pairBase(base: string): string {
  return ({ A: "U", T: "A", G: "C", C: "G" } as Record<string, string>)[base] ?? "?";
}

export const pairTriplet = (triplet: string) => [...triplet].map(pairBase).join("");

/** An mRNA read in triplets as amino acids (one letters), up to the end of the text. */
export function translate(mrna: string): string[] {
  const out: string[] = [];
  for (let i = 0; i + 3 <= mrna.length; i += 3) out.push(translateCodon(mrna.slice(i, i + 3)) ?? "?");
  return out;
}

// ---- the sun -----------------------------------------------------------------------------------------------------

export interface Segment {
  ring: 1 | 2 | 3 | 4;
  /** Start and end angle in degrees, clockwise from the top. */
  from: number;
  to: number;
  label: string;
  path: string;
  /** Where the label sits. */
  x: number;
  y: number;
  rotate: number;
}

const RADII: [number, number][] = [
  [20, 52],
  [52, 84],
  [84, 112],
  [112, 150],
];

const point = (radius: number, degrees: number): [number, number] => {
  const rad = ((degrees - 90) * Math.PI) / 180;
  return [Math.round(radius * Math.cos(rad) * 100) / 100, Math.round(radius * Math.sin(rad) * 100) / 100];
};

function arc(ring: number, from: number, to: number): string {
  const [inner, outer] = RADII[ring - 1] as [number, number];
  const [x1, y1] = point(outer, from);
  const [x2, y2] = point(outer, to);
  const [x3, y3] = point(inner, to);
  const [x4, y4] = point(inner, from);
  const large = to - from > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${outer} ${outer} 0 ${large} 1 ${x2} ${y2} L ${x3} ${y3} A ${inner} ${inner} 0 ${large} 0 ${x4} ${y4} Z`;
}

function segment(ring: 1 | 2 | 3 | 4, from: number, to: number, label: string): Segment {
  const [inner, outer] = RADII[ring - 1] as [number, number];
  const middle = (from + to) / 2;
  const [x, y] = point((inner + outer) / 2, middle);
  // radial text, turned so that it never stands upside down
  const rotate = middle > 180 ? middle - 270 : middle - 90;
  return { ring, from, to, label, path: arc(ring, from, to), x, y, rotate };
}

/** All segments of the sun: ring 1 the first base, ring 2 the second, ring 3 the third, ring 4 the amino acid. */
export function sunSegments(): Segment[] {
  const out: Segment[] = [];
  const step = 360 / 64;
  for (let a = 0; a < 4; a++) out.push(segment(1, a * 90, (a + 1) * 90, BASES[a] as string));
  for (let i = 0; i < 16; i++) out.push(segment(2, i * 22.5, (i + 1) * 22.5, BASES[i % 4] as string));
  for (let i = 0; i < 64; i++) out.push(segment(3, i * step, (i + 1) * step, BASES[i % 4] as string));
  // ring 4: neighbouring codons of one amino acid in one segment
  let start = 0;
  for (let i = 1; i <= 64; i++) {
    if (i === 64 || TABLE[i] !== TABLE[start]) {
      const letter = TABLE[start] as string;
      const label = letter === "*" ? "Stopp" : (AMINO[letter]?.code3 ?? "?");
      out.push(segment(4, start * step, i * step, label));
      start = i;
    }
  }
  return out;
}

/** The codon (three bases) of every sun position, for tests and the table: codon of index i in ring 3. */
export const codonOf = (index: number) =>
  `${BASES[Math.floor(index / 16)]}${BASES[Math.floor(index / 4) % 4]}${BASES[index % 4]}`;

// ---- the exercise ------------------------------------------------------------------------------------------------

export interface Props {
  /** The task text. */
  task: string;
  /** The messages for the typical mistakes, in the order of about.mistakes. */
  mistakes: readonly string[];
  /** Message when the mRNA is wrong in a base other than a typical mistake, with {n} for the base number. */
  mrnaHint?: string;
  /** Message when the mRNA is right but an amino acid is not, with {n} for the codon number. */
  aminoHint?: string;
  /** Message when the learner checks with empty fields. */
  empty?: string;
}

export interface Task {
  /** Three template triplets, for example ["TAC", "CGA", "TTT"]. */
  template: string[];
}

export interface Answer {
  /** The mRNA the learner wrote, bases A, U, G, C or the mistaken T. */
  mrna: string;
  /** The amino acids (one letter each) the learner chose. */
  aminos: string[];
}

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

const mrnaOf = (task: Task) => task.template.map(pairTriplet).join("");
const templateText = (task: Task) => task.template.join("");
const toRna = (dna: string) => dna.replace(/T/g, "U");

/**
 * The task of a seed: a start codon (template TAC), one more codon, and a third that is a stop codon in every second
 * task. The three mistakes (copy, T, template read as codon) each give a different answer.
 */
export function generate(seed: number, _props?: Props): Task {
  const next = random(seed);
  for (let attempt = 0; attempt < 200; attempt++) {
    // every second task ends with a stop codon
    const stopLast = seed % 2 === 0;
    const second = codonOf(Math.floor(next() * 64));
    const third = stopLast
      ? (["UAA", "UAG", "UGA"][Math.floor(next() * 3)] ?? "UAA")
      : codonOf(Math.floor(next() * 64));
    const codons = ["AUG", second, third];
    const template = codons.map((c) => [...c].map((b) => ({ U: "A", A: "T", G: "C", C: "G" })[b] as string).join(""));
    const task: Task = { template };
    const right = translate(mrnaOf(task));
    const ok =
      translateCodon(second) !== "*" &&
      (stopLast || translateCodon(third) !== "*") &&
      new Set(codons).size === 3 &&
      // the template read as codons must give other amino acids (a stop is another answer too)
      translate(toRna(templateText(task))).every((a, i) => a !== right[i]) &&
      // the copy of the template must differ from the right mRNA in every base
      [...mrnaOf(task)].every((b, i) => b !== toRna(templateText(task))[i]);
    if (ok) return task;
  }
  return { template: ["TAC", "CGA", "TTT"] };
}

/** The right answer: the pairing mRNA and its amino acids. */
export function solution(task: Task): Answer {
  const mrna = mrnaOf(task);
  return { mrna, aminos: translate(mrna) };
}

/** Whether the answer is right: the mRNA is the pairing one and the amino acids are those of this mRNA. */
export function check(task: Task, answer: Answer): boolean {
  const right = solution(task);
  return (
    answer.mrna === right.mrna && answer.aminos.length === 3 && answer.aminos.every((a, i) => a === right.aminos[i])
  );
}

/** A wrong answer: the template copied as it is, with U for T. */
export function wrong(task: Task): Answer {
  return mistakes(task)[0] as Answer;
}

/**
 * The answers of the typical mistakes, in the order of about.mistakes:
 * 1. the template copied (every base the same, U for T), then read;
 * 2. the right mRNA, but written with T instead of U;
 * 3. the right mRNA, but the amino acids read from the template triplets as if they were codons.
 */
export function mistakes(task: Task): Answer[] {
  const right = solution(task);
  const copy = toRna(templateText(task));
  return [
    { mrna: copy, aminos: translate(copy) },
    { mrna: right.mrna.replace(/U/g, "T"), aminos: right.aminos },
    { mrna: right.mrna, aminos: translate(toRna(templateText(task))) },
  ];
}

const same = (a: Answer, b: Answer) => a.mrna === b.mrna && a.aminos.join() === b.aminos.join();

/** The app's message for a wrong answer, from the props: that of its typical mistake, or none. */
export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const index = mistakes(task).findIndex((m) => same(m, answer));
  if (index >= 0) return props.mistakes[index];
  const right = solution(task);
  const base = [...right.mrna].findIndex((b, i) => answer.mrna[i] !== b);
  if (base >= 0) return props.mrnaHint?.replace(/\{n\}/g, String(base + 1));
  const codon = right.aminos.findIndex((a, i) => answer.aminos[i] !== a);
  return codon >= 0 ? props.aminoHint?.replace(/\{n\}/g, String(codon + 1)) : undefined;
}

/** The message when "Prüfen" is pressed with empty fields. */
export function unanswered(props: Props, _lang?: string): string {
  return props.empty ?? "Fülle alle neun Basen der mRNA und alle drei Aminosäuren aus, dann prüfe.";
}

/** The text the learner sees after "Prüfen" is the app's: answers as short text. */
export function show(answer: Answer, _task?: Task, _props?: Props, _lang?: string): string {
  return `mRNA ${answer.mrna}: ${answer.aminos.map((a) => AMINO[a]?.code3 ?? "?").join("–")}`;
}

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  return {
    task: `${props.task} Matrizenstrang: ${task.template.join(" ")}.`,
    solution: show(solution(task)),
  };
}

export function template(props: Props, _lang: string): string {
  return `${props.task} Matrizenstrang: {Matrize}.`;
}

export function params(task: Task, _props: Props, _lang: string): Record<string, string> {
  return { Matrize: task.template.join(" ") };
}

export const about = {
  task: "Ein Matrizenstrang der DNA aus drei Tripletts (zum Beispiel TAC CGA TTT) ist gegeben. Das Kind schreibt die mRNA Base für Base darunter (A, U, G, C; nicht T) und liest mit der Code-Sonne von innen nach außen die Aminosäure zu jedem mRNA-Codon.",
  answer: "Neun Basen der mRNA und drei Aminosäuren, dann „Prüfen“.",
  correct:
    "Richtig, wenn jede Base gepaart ist (A–U, T–A, G–C, C–G) und die drei Aminosäuren zu den mRNA-Codons gehören.",
  mistakes: [
    "Den Matrizenstrang abgeschrieben (nur T durch U ersetzt) statt gepaart.",
    "Die mRNA mit T statt U geschrieben.",
    "Die Aminosäuren zu den Tripletts des Matrizenstrangs gelesen statt zu den mRNA-Codons.",
  ],
};
