import { expect, test } from "vite-plus/test";
import {
  check,
  codonOf,
  describe,
  generate,
  mistakes,
  pairTriplet,
  params,
  reason,
  show,
  solution,
  sunSegments,
  template,
  translate,
  translateCodon,
  wrong,
} from "./CodeSonne.ts";

const props = {
  task: "Schreibe die mRNA und lies die Aminosäuren.",
  mistakes: ["Kopie", "Mit T", "Matrize gelesen"],
  mrnaHint: "Base {n}",
  aminoHint: "Codon {n}",
};

test("the standard code: start, stop and some well known codons", () => {
  expect(translateCodon("AUG")).toBe("M");
  expect(translateCodon("UAA")).toBe("*");
  expect(translateCodon("UAG")).toBe("*");
  expect(translateCodon("UGA")).toBe("*");
  expect(translateCodon("UUU")).toBe("F");
  expect(translateCodon("GGC")).toBe("G");
  expect(translateCodon("UGG")).toBe("W");
  expect(translateCodon("AUGG")).toBeUndefined();
  expect(translateCodon("ATG")).toBeUndefined();
  const stops = Array.from({ length: 64 }, (_, i) => codonOf(i)).filter((c) => translateCodon(c) === "*");
  expect(stops.sort()).toEqual(["UAA", "UAG", "UGA"]);
});

test("the sun has the four rings in full", () => {
  const segments = sunSegments();
  expect(segments.filter((s) => s.ring === 1)).toHaveLength(4);
  expect(segments.filter((s) => s.ring === 2)).toHaveLength(16);
  expect(segments.filter((s) => s.ring === 3)).toHaveLength(64);
  const ring4 = segments.filter((s) => s.ring === 4);
  expect(ring4[0]?.from).toBe(0);
  expect(ring4[ring4.length - 1]?.to).toBeCloseTo(360);
});

test("pairing and translating", () => {
  expect(pairTriplet("TAC")).toBe("AUG");
  expect(translate("AUGUUU")).toEqual(["M", "F"]);
});

test("right answer passes; each typical mistake fails with its own message", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(task.template[0]).toBe("TAC");
    const right = solution(task);
    expect(check(task, right)).toBe(true);
    expect(right.aminos[0]).toBe("M");
    expect(check(task, wrong(task))).toBe(false);
    const wrongs = mistakes(task);
    wrongs.forEach((m, i) => {
      expect(check(task, m)).toBe(false);
      expect(reason(task, m, props)).toBe(props.mistakes[i]);
    });
    expect(new Set(wrongs.map((m) => `${m.mrna}|${m.aminos.join()}`)).size).toBe(3);
    expect(reason(task, { mrna: right.mrna, aminos: ["A", "A", "A"] }, props)).toBe("Codon 1");
  }
});

test("another answer than the solution's string is not accepted", () => {
  const task = generate(3, props);
  const right = solution(task);
  expect(check(task, { mrna: right.mrna, aminos: [...right.aminos].reverse() })).toBe(false);
  expect(check(task, { mrna: right.mrna.slice(1), aminos: right.aminos })).toBe(false);
});

test("describe, template, params and show state the task for a tutor", () => {
  const task = generate(1, props);
  expect(describe(task, props, "de").task).toContain(task.template.join(" "));
  expect(template(props, "de")).toContain("{Matrize}");
  expect(params(task, props, "de")).toEqual({ Matrize: task.template.join(" ") });
  expect(show(solution(task))).toContain("Met");
});

test("a wrong base or amino acid is named by its number", () => {
  const task = generate(1, props);
  const right = solution(task);
  const bases = [...right.mrna];
  bases[4] = bases[4] === "A" ? "G" : "A";
  expect(reason(task, { mrna: bases.join(""), aminos: right.aminos }, props)).toBe("Base 5");
  const aminos = [...right.aminos];
  aminos[2] = aminos[2] === "A" ? "G" : "A";
  expect(reason(task, { mrna: right.mrna, aminos }, props)).toBe("Codon 3");
});

test("every second task ends with a stop codon, and the answer says so", () => {
  const even = generate(2, props);
  expect(solution(even).aminos[2]).toBe("*");
  expect(check(even, solution(even))).toBe(true);
  expect(solution(generate(3, props)).aminos).not.toContain("*");
  expect(show(solution(even))).toContain("Stopp");
});
