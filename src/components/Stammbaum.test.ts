import { expect, test } from "vite-plus/test";
import {
  FAMILIES,
  check,
  describe,
  generate,
  generationOf,
  layout,
  mistakes,
  params,
  reason,
  show,
  solution,
  template,
  wrong,
} from "./Stammbaum.ts";

const props = {
  task: "Welcher Erbgang passt?",
  mistakes: ["ad falsch", "ar falsch", "xr falsch"],
  names: { ad: "autosomal dominant", ar: "autosomal rezessiv", xr: "X-chromosomal rezessiv" },
};

test("generations and layout", () => {
  expect(generationOf("I-2")).toBe(0);
  expect(generationOf("III-1")).toBe(2);
  for (const family of FAMILIES) {
    const l = layout(family.persons);
    expect(l.placed).toHaveLength(family.persons.length);
    for (const q of l.placed) expect(q.x).toBeGreaterThan(0);
    // no two persons of one generation on the same spot
    for (const a of l.placed)
      for (const b of l.placed) if (a !== b && a.y === b.y) expect(Math.abs(a.x - b.x)).toBeGreaterThan(30);
    expect(l.lines.length).toBeGreaterThan(8);
  }
});

test("the three families show different patterns", () => {
  expect(FAMILIES.slice(0, 3).map((f) => f.erbgang)).toEqual(["ar", "ad", "xr"]);
  const ar = FAMILIES[0]!.persons;
  // recessive: healthy parents with an affected child
  expect(ar.find((p) => p.id === "II-1")?.affected).toBe(true);
  expect(ar.find((p) => p.id === "I-1")?.affected).toBe(false);
  // X-linked: only men are affected
  expect(FAMILIES[2]!.persons.filter((p) => p.affected).every((p) => p.sex === "m")).toBe(true);
  // dominant: every affected child has an affected parent
  const ad = FAMILIES[1]!.persons;
  for (const p of ad.filter((x) => x.affected && x.parents))
    expect(p.parents!.some((id) => ad.find((q) => q.id === id)!.affected)).toBe(true);
});

test("check, mistakes and reasons", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    mistakes(task).forEach((m, i) => {
      if (m === undefined) return;
      expect(check(task, m)).toBe(false);
      expect(reason(task, m, props)).toBe(props.mistakes[i]);
    });
    expect(mistakes(task).filter((m) => m !== undefined)).toHaveLength(2);
  }
});

test("tutor texts", () => {
  const task = generate(3);
  expect(describe(task, props, "de").solution).toBe(props.names[solution(task)]);
  expect(template(props, "de")).toContain("{Personen}");
  expect(params(task, props, "de")["Personen"]).toContain("I-1");
  expect(show("ar", task, props)).toBe("autosomal rezessiv");
});
