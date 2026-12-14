import { expect, test } from "vite-plus/test";
import { sunSegments } from "./CodeSonne.ts";

test("the sun shown has labels on every segment", () => {
  const segments = sunSegments();
  expect(segments.length).toBeGreaterThan(84);
  expect(segments.every((s) => s.label !== "" && s.path.startsWith("M "))).toBe(true);
});
