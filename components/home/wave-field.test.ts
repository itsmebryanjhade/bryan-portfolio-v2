import { expect, it } from "vitest";
import { makeFlow, relax, stir, wave } from "./wave-field";

it("keeps brightness between 0 and 1 everywhere and changes over time", () => {
  for (let x = 0; x < 800; x += 37) for (let y = 0; y < 200; y += 13) {
    const v = wave(x, y, x / 100);
    expect(v).toBeGreaterThanOrEqual(0);
    expect(v).toBeLessThanOrEqual(1);
  }
  expect(wave(100, 50, 0)).not.toBeCloseTo(wave(100, 50, 10));
});

it("pushes the field along a stroke, then lets it settle back", () => {
  const f = makeFlow(20, 10);
  stir(f, 10, 5, 3, 0, 3);
  const k = 5 * 20 + 10;
  expect(f.dx[k]).toBeGreaterThan(1);
  expect(f.dx[0]).toBeCloseTo(0);
  const before = f.dx[k];
  for (let n = 0; n < 200; n++) relax(f);
  expect(f.dx[k]).toBeLessThan(before * 0.05);
});
