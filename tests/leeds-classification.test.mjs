import assert from "node:assert/strict";
import test from "node:test";
import { calculateLeedsClassification } from "../src/lib/leeds-classification.mjs";

test("Leeds uses exact 1:2 weighting and awards First at 69.5", () => {
 const result = calculateLeedsClassification(73.5, 67.5);
 assert.equal(result?.average, 69.5);
 assert.match(result?.classification ?? "", /First/);
});

test("Leeds rounds to one decimal before applying each promotion boundary", () => {
 for (const [mark, rounded, classification] of [
  [69.45, 69.5, /First/],
  [69.44, 69.4, /2:1/],
  [59.5, 59.5, /2:1/],
  [59.4, 59.4, /2:2/],
  [49.5, 49.5, /2:2/],
  [49.4, 49.4, /Third/],
  [39.5, 39.5, /Third/],
  [39.4, 39.4, /Below/],
 ]) {
  const result = calculateLeedsClassification(mark, mark);
  assert.equal(result?.average, rounded);
  assert.match(result?.classification ?? "", classification);
 }
});

test("Leeds rejects percentages outside the supported range", () => {
 assert.equal(calculateLeedsClassification(101, 50), null);
 assert.equal(calculateLeedsClassification(-1, 50), null);
 assert.equal(calculateLeedsClassification(50, NaN), null);
 assert.equal(calculateLeedsClassification(0, 0)?.average, 0);
});
