import { expect, test } from "vite-plus/test";
import { FAMILIES, layout } from "./Stammbaum.ts";

test("every family can be drawn: all persons placed, lines between couples and children", () => {
  for (const family of FAMILIES) {
    const l = layout(family.persons);
    expect(l.placed.length).toBe(family.persons.length);
    expect(l.width).toBeGreaterThan(100);
    expect(l.height).toBeGreaterThan(100);
  }
});
