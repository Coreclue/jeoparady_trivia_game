const test = require("node:test");
const assert = require("node:assert/strict");
const {
  normalizeAnswer,
  isCorrectAnswer,
  calculateNextScore
} = require("../src/game");

test("normalizeAnswer trims and lowercases input", () => {
  assert.equal(normalizeAnswer("  MaRs "), "mars");
});

test("isCorrectAnswer matches regardless of casing and spaces", () => {
  assert.equal(isCorrectAnswer("  George Washington ", "george washington"), true);
});

test("calculateNextScore adds value when correct", () => {
  assert.equal(calculateNextScore(0, 100, true), 100);
});

test("calculateNextScore subtracts value when incorrect", () => {
  assert.equal(calculateNextScore(200, 100, false), 100);
});
