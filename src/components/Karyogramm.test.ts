import { expect, test } from "vite-plus/test";
import {
  KARYOTYPES,
  check,
  describe,
  generate,
  layout,
  mistakes,
  params,
  reason,
  show,
  solution,
  template,
  total,
  wrong,
} from "./Karyogramm.ts";

const props = { task: "Zähle.", pairsMessage: "Paare", sexMessage: "Geschlecht", countMessage: "Zahl" };

test("the karyotypes", () => {
  expect(KARYOTYPES.map(total)).toEqual([46, 46, 47, 47]);
  expect(KARYOTYPES[0]!.slots).toHaveLength(23);
  expect(KARYOTYPES[1]!.slots).toHaveLength(24);
  expect(KARYOTYPES[2]!.slots.find((s) => s.name === "21")?.copies).toBe(3);
});

test("layout: every chromosome is a rod, the sun-free picture has room", () => {
  for (const k of KARYOTYPES) {
    const l = layout(k);
    expect(l.placed.flatMap((p) => p.rods)).toHaveLength(total(k));
    for (const p of l.placed) for (const r of p.rods) expect(r.x).toBeGreaterThan(0);
  }
});

test("check, mistakes and reasons for every karyotype", () => {
  for (let seed = 0; seed < 8; seed++) {
    const task = generate(seed);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    const [pairs, sex] = mistakes(task);
    expect(check(task, pairs!)).toBe(false);
    expect(check(task, sex!)).toBe(false);
    expect(reason(task, pairs!, props)).toBe("Paare");
    expect(reason(task, sex!, props)).toBe("Geschlecht");
    expect(reason(task, { count: 99, sex: solution(task).sex }, props)).toBe("Zahl");
    expect(pairs!.count).not.toBe(sex!.count);
  }
});

test("tutor texts", () => {
  const task = generate(2);
  expect(describe(task, props, "de").solution).toBe("47 Chromosomen, weiblich");
  expect(template(props, "de")).toContain("{Chromosomen}");
  expect(params(task, props, "de")["Chromosomen"]).toContain("21×3");
  expect(show({ count: 46, sex: "m" })).toBe("46 Chromosomen, männlich");
});
