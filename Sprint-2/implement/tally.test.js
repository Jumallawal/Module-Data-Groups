const tally = require("./tally.js");

/**
 * tally array
 *
 * In this task, you'll need to implement a function called tally
 * that will take a list of items and count the frequency of each item
 * in an array
 *
 * For example:
 *
 * tally(['a']), target output: { a: 1 }
 * tally(['a', 'a', 'a']), target output: { a: 3 }
 * tally(['a', 'a', 'b', 'c']), target output: { a : 2, b: 1, c: 1 }
 */

// Acceptance criteria:

// Given a function called tally
// When passed an array of items
// Then it should return an object containing the count for each unique item

test("returns an empty object for an empty array", () => {
  expect(tally([])).toEqual({});
});

test("counts each unique item", () => {
  expect(tally(["a", "a", "b", "c", "a"])).toEqual({
    a: 3,
    b: 1,
    c: 1,
  });
});

test("safely counts a key named __proto__", () => {
  expect(tally(["__proto__", "__proto__", "a"])).toEqual({
    ["__proto__"]: 2,
    a: 1,
  });
});

test("throws for non-array input", () => {
  expect(() => tally("a")).toThrow(TypeError);
});
