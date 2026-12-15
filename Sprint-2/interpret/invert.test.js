const invert = require("./invert.js");

test("swaps the key and value of one property", () => {
  expect(invert({ a: 1 })).toEqual({ 1: "a" });
});

test("swaps the keys and values of multiple properties", () => {
  expect(invert({ a: 1, b: 2 })).toEqual({ 1: "a", 2: "b" });
});

test("returns an empty object for an empty object", () => {
  expect(invert({})).toEqual({});
});

test("uses the last key when multiple properties have the same value", () => {
  expect(invert({ first: "same", second: "same" })).toEqual({
    same: "second",
  });
});
