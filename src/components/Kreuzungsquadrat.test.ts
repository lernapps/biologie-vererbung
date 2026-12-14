import { expect, test } from "vite-plus/test";
import {
  check,
  combine,
  describe,
  generate,
  mistakes,
  params,
  reason,
  show,
  solution,
  template,
  wrong,
} from "./Kreuzungsquadrat.ts";

const props = {
  task: "Kreuze {p1} mit {p2}. Merkmal: {trait}.",
  traits: [
    { letter: "R", dominant: "rund", recessive: "runzelig" },
    { letter: "G", dominant: "gelb", recessive: "grün" },
  ],
  mistakes: ["Eltern 1 kopiert", "Eltern 2 kopiert"],
  fieldHint: "Feld {n}",
};

test("combining alleles: dominant first", () => {
  expect(combine("A", "A")).toBe("AA");
  expect(combine("a", "A")).toBe("Aa");
  expect(combine("A", "a")).toBe("Aa");
  expect(combine("a", "a")).toBe("aa");
});

test("the classic crosses", () => {
  expect(solution({ trait: 0, parent1: "Aa", parent2: "Aa" })).toEqual(["AA", "Aa", "Aa", "aa"]);
  expect(solution({ trait: 0, parent1: "AA", parent2: "aa" })).toEqual(["Aa", "Aa", "Aa", "Aa"]);
  expect(solution({ trait: 0, parent1: "Aa", parent2: "aa" })).toEqual(["Aa", "aa", "Aa", "aa"]);
  expect(solution({ trait: 0, parent1: "Aa", parent2: "AA" })).toEqual(["AA", "Aa", "AA", "Aa"]);
});

test("every seed: right answer passes, mistakes and wrong fail with their message", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    mistakes(task).forEach((m, i) => {
      if (m === undefined) return;
      expect(check(task, m)).toBe(false);
      expect(reason(task, m, props)).toBe(props.mistakes[i]);
    });
    const right = solution(task);
    const other = [...right];
    other[2] = other[2] === "aa" ? "AA" : "aa";
    expect(reason(task, other, props)).toBe("Feld 3");
  }
});

test("the tutor texts", () => {
  const task = generate(1, props);
  expect(describe(task, props, "de").task).toContain("Merkmal");
  expect(template(props, "de")).toContain("{p1}");
  expect(Object.keys(params(task, props, "de"))).toEqual(["trait", "p1", "p2"]);
  expect(show(solution(task))).toContain(",");
});
