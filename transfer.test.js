import test from "node:test";
import assert from "node:assert/strict";
import { estimate } from "./api/transfer.js";
test("tier accounting", () => {
  const results = [3, 4, 8].map((n) => estimate(n, 100));
  assert.deepEqual(
    results.map((x) => x.increment),
    [628914041, 175733888, 771986432],
  );
  assert.equal(
    results.reduce((a, b) => a + b.increment, 0),
    1576634361,
  );
  assert.equal(estimate(4, 50).seconds.toFixed(1), "128.7");
});
test("reject unknown tiers and unsafe values", () => {
  for (const pair of [
    [2, 100],
    [3, 0],
    [4, NaN],
    [8, Infinity],
  ])
    assert.throws(() => estimate(...pair));
});
