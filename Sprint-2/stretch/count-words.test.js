const countWords = require("./count-words.js");

test("counts each word in a string", () => {
  expect(countWords("you and me and you")).toEqual({
    you: 2,
    and: 2,
    me: 1,
  });
});

test("ignores punctuation and differences in letter case", () => {
  expect(countWords("Hello, hello! WORLD.")).toEqual({
    hello: 2,
    world: 1,
  });
});

test("orders words from most frequent to least frequent", () => {
  expect(Object.keys(countWords("red blue blue green green green"))).toEqual([
    "green",
    "blue",
    "red",
  ]);
});

test("returns an empty object when the string has no words", () => {
  expect(countWords(" ... !!! ")).toEqual({});
});

test("throws for non-string input", () => {
  expect(() => countWords(null)).toThrow(TypeError);
});
