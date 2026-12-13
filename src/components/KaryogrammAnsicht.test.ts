import { expect, test } from "vite-plus/test";
import { KARYOTYPES, layout } from "./Karyogramm.ts";

test("every karyotype can be drawn", () => {
  for (const k of KARYOTYPES) {
    const l = layout(k);
    expect(l.width).toBe(360);
    expect(l.height).toBeGreaterThan(150);
  }
});
