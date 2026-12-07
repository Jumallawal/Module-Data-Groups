// totalTill takes an object representing coins in a till

// Given an object of coins
// When this till object is passed to totalTill
// Then it should return the total amount in pounds

function totalTill(till) {
  let total = 0;

  for (const [coin, quantity] of Object.entries(till)) {
    const coinValueInPence = Number(coin.slice(0, -1));
    total += coinValueInPence * quantity;
  }

  return `£${(total / 100).toFixed(2)}`;
}

const till = {
  "1p": 10,
  "5p": 6,
  "50p": 4,
  "20p": 10,
};
const totalAmount = totalTill(till);

// a) What is the target output when totalTill is called with the till object?
// Answer: The coins add up to 440 pence, so the output is "£4.40".

// b) Why do we need to use Object.entries inside the for...of loop in this function?
// Answer: It gives the loop each coin name and its quantity as a pair.

// c) What does coin * quantity evaluate to inside the for...of loop?
// Answer: It evaluates to NaN because coin is a string such as "1p".
// We remove the final "p" and convert the coin value to a number first.

// d) Write a test for this function to check it works and then fix the implementation of totalTill.
// Answer: The implementation is fixed, and its tests are in till.test.js.

module.exports = totalTill;
