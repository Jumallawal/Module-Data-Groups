const solve = require("./solution.js");

const {
  calculateFrequency,
  findFirstRepeatedFrequency,
} = solve;

describe("Advent of Code 2018 Day 1", () => {
  test("calculates the resulting frequency", () => {
    expect(calculateFrequency("+1\n-2\n+3\n+1")).toBe(3);
  });

  test("ignores blank and invalid entries", () => {
    expect(calculateFrequency(["+10", "-5", "", "not-a-number"])).toBe(5);
  });

  test.each([
    ["+1\n-1", 0],
    ["+3\n+3\n+4\n-2\n-4", 10],
    ["-6\n+3\n+8\n+5\n-6", 5],
    ["+7\n+7\n-2\n-7\n-4", 14],
  ])("finds the first repeated frequency", (input, expected) => {
    expect(findFirstRepeatedFrequency(input)).toBe(expected);
  });

  test("returns both answers", () => {
    expect(solve("+1\n-2\n+3\n+1")).toEqual({
      partOne: 3,
      partTwo: 2,
    });
  });
});
