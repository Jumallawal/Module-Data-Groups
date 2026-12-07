// In the prep, we implemented a function to parse query strings.
// Unfortunately, it contains several bugs!
// Below is one test case for an edge case the implementation doesn't handle well.
// Fix the implementation for this test, and try to think of as many other edge cases as possible - write tests and fix those too.

const parseQueryString = require("./querystring.js");

test("parses querystring values containing =", () => {
  expect(parseQueryString("equation=x=y+1")).toEqual({
    "equation": "x=y+1",
  });
});

test("parses multiple values and preserves plus signs", () => {
  expect(parseQueryString("name=Sam+Lee&city=New+York")).toEqual({
    name: "Sam+Lee",
    city: "New+York",
  });
});

test("keeps an empty value and assigns an empty value to keys without =", () => {
  expect(parseQueryString("empty=&bare")).toEqual({
    empty: "",
    bare: "",
  });
});

test("ignores empty segments and returns an empty object for empty input", () => {
  expect(parseQueryString("&&")).toEqual({});
  expect(parseQueryString("")).toEqual({});
});

test("uses the last value for repeated keys", () => {
  expect(parseQueryString("a=first&a=last")).toEqual({ a: "last" });
});

test("rejects non-string input", () => {
  expect(() => parseQueryString(null)).toThrow(TypeError);
});
