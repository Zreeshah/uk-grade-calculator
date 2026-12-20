import assert from "node:assert/strict";
import test from "node:test";
import { calculateSheffieldHallam as calculate } from "../src/lib/sheffield-hallam-classification.mjs";

const modules = (marks) => marks.map((mark) => ({ mark, credits: 20 }));

test("Method 2: same 69% average, different outcomes at 60 vs 40 qualifying credits", () => {
 const first = calculate(58, modules([70, 70, 70, 68, 68, 68]));
 const upperSecond = calculate(58, modules([73, 73, 67, 67, 67, 67]));
 for (const result of [first, upperSecond]) {
  assert.equal(result.methodOne.average, 66.25);
  assert.equal(result.methodTwo.average, 69);
  assert.equal(result.bestMethod, 2);
 }
 assert.equal(first.best.label, "First");
 assert.equal(first.best.borderline, true);
 assert.equal(first.creditProfile[0].credits, 60);
 assert.equal(upperSecond.best.label, "2:1");
 assert.equal(upperSecond.creditProfile[0].credits, 40);
});

test("Method 1 may win at exactly 70%; Level 6 credits are weighted by size", () => {
 const result = calculate(76, modules([68, 68, 68, 68, 68, 68]));
 assert.equal(result.methodOne.average, 70);
 assert.equal(result.bestMethod, 1);
 assert.equal(result.best.borderline, false);
 const weighted = calculate(60, [{ mark: 75, credits: 40 }, { mark: 60, credits: 80 }]);
 assert.equal(weighted.methodTwo.average, 65);
 assert.equal(weighted.creditProfile[0].credits, 40);
});

test("lower borderline bands and inclusive boundaries use at least 60 credits", () => {
 const profile = (higher, lower) => [{ mark: higher, credits: 60 }, { mark: lower, credits: 60 }];
 assert.equal(calculate(40, profile(70, 66)).best.label, "2:1");
 assert.equal(calculate(40, profile(70, 66.02)).best.label, "First");
 assert.equal(calculate(40, profile(70, 69.98)).best.label, "First");
 assert.equal(calculate(40, profile(60, 58)).best.label, "2:1");
 assert.equal(calculate(40, profile(50, 48)).best.label, "2:2");
 assert.equal(calculate(40, profile(70, 66.01)).needsBoardCheck, true);
 assert.equal(calculate(40, profile(70, 69.99)).needsBoardCheck, true); // falls between two published bands
 assert.equal(calculate(68, [{ mark: 69.99, credits: 119 }, { mark: 70, credits: 1 }]).needsBoardCheck, true);
});

test("invalid marks, out-of-scope credit totals, and missing credits do not classify", () => {
 assert.match(calculate(101, []).error, /Level 5/);
 assert.match(calculate(58, [{ mark: 100.01, credits: 120 }]).error, /0 to 100/);
 assert.match(calculate(58, [{ mark: 60, credits: 0 }]).error, /credits/);
 assert.match(calculate(58, modules([70, 70, 70, 68, 68])).error, /120/);
 assert.match(calculate(58, modules([70, 70, 70, 68, 68, 68, 68])).error, /140/);
});
