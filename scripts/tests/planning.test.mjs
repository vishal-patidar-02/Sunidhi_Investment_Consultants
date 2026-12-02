import test from "node:test";
import assert from "node:assert/strict";
import {
  projectSIP,
  formatINR,
} from "../../artifacts/sunidhi-investments/src/lib/planning.ts";

test("zero-return scenario preserves contributions exactly", () => {
  assert.deepEqual(projectSIP(5000, 10, 0), {
    invested: 600000,
    total: 600000,
    growth: 0,
  });
});
test("projection matches an independently accumulated monthly cash flow", () => {
  let balance = 0;
  for (let month = 0; month < 120; month++) balance = (balance + 5000) * 1.01;
  const result = projectSIP(5000, 10, 12);
  assert.ok(Math.abs(result.total - balance) < 0.01);
  assert.equal(result.invested, 600000);
  assert.ok(Math.abs(result.growth - (balance - 600000)) < 0.01);
});
test("zero-duration and zero-contribution cases stay finite", () => {
  assert.deepEqual(projectSIP(5000, 0, 10), {
    invested: 0,
    total: 0,
    growth: 0,
  });
  assert.equal(projectSIP(0, 10, 12).total, 0);
});
test("calculator rejects invalid assumptions", () => {
  for (const input of [
    [-1, 10, 12],
    [5000, NaN, 12],
    [5000, 10, Infinity],
    [5000, 10, -2],
  ])
    assert.throws(() => projectSIP(...input), RangeError);
});
test("amounts use Indian currency grouping", () => {
  assert.equal(formatINR(1234567), "₹12,34,567");
});
