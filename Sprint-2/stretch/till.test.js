const totalTill = require("./till.js");

test("returns the total value of the example till in pounds", () => {
  expect(
    totalTill({
      "1p": 10,
      "5p": 6,
      "50p": 4,
      "20p": 10,
    })
  ).toBe("£4.40");
});

test("returns a zero balance for an empty till", () => {
  expect(totalTill({})).toBe("£0.00");
});

test("calculates a total with a decimal number of pounds", () => {
  expect(totalTill({ "1p": 2, "50p": 1 })).toBe("£0.52");
});
