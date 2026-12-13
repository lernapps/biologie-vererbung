import { expect, test } from "vite-plus/test";
import { check, generate, solution, wrong } from "./StammbaumAufgabe.ts";

test("the exercise module takes the right answer and rejects a wrong one", () => {
  for (let seed = 1; seed <= 9; seed++) {
    const task = generate(seed);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
});
