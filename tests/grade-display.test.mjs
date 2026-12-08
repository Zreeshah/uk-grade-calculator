import test from "node:test";
import assert from "node:assert/strict";
import { formatClassifiedAverage, getMastersClassification } from "../src/lib/grades.ts";

test("near-boundary marks do not display in the higher class", () => {
 for (const cutoff of [40, 50, 60, 70]) {
  assert.equal(formatClassifiedAverage(cutoff - 0.001), `${cutoff - 0.001}%`);
  assert.equal(formatClassifiedAverage(cutoff), `${cutoff}.00%`);
 }
 assert.equal(formatClassifiedAverage(69.99999999), "<70.00%");
 assert.equal(formatClassifiedAverage(69.98), "69.98%");
 assert.equal(formatClassifiedAverage(40 - 0.001, getMastersClassification), "40.00%");
});
