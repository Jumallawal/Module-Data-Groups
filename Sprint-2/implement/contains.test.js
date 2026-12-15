const contains = require("./contains.js");

/*
Implement a function called contains that checks an object contains a
particular property

E.g. contains({a: 1, b: 2}, 'a') // returns true
as the object contains a key of 'a'

E.g. contains({a: 1, b: 2}, 'c') // returns false
as the object doesn't contains a key of 'c'
*/

// Acceptance criteria:

// Given a contains function
// When passed an object and a property name
// Then it should return true if the object contains the property, false otherwise

test("returns false for an empty object", () => {
  expect(contains({}, "a")).toBe(false);
});

test("returns true for an existing property", () => {
  expect(contains({ a: 1, b: 2 }, "a")).toBe(true);
});

test("returns false for a missing property", () => {
  expect(contains({ a: 1, b: 2 }, "c")).toBe(false);
});

test("returns true for a property whose value is undefined", () => {
  expect(contains({ a: undefined }, "a")).toBe(true);
});

test.each([null, undefined, "text", 42, ["a"]])(
  "returns false for invalid object input %p",
  (input) => {
    expect(contains(input, "a")).toBe(false);
  }
);
