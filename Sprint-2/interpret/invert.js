// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }
//   Before the fix, invert({ a: 1 }) returned { key: 1 }.

// b) What is the current return value when invert is called with { a: 1, b: 2 }
//   Before the fix, invert({ a: 1, b: 2 }) returned { key: 2 }.

// c) What is the target return value when invert is called with {a : 1, b: 2}
//   The target for invert({ a: 1, b: 2 }) is { "1": "a", "2": "b" }.

// c) What does Object.entries return? Why is it needed in this program?
//   Object.entries({ a: 1, b: 2 }) returns [["a", 1], ["b", 2]].
//   It gives the loop each original key and value so they can be swapped.

// d) Explain why the current return value is different from the target output
//   The old code used invertedObj.key, which always writes to the same
//   property named "key". The fixed code uses invertedObj[value] = key.

// e) Fix the implementation of invert (and write tests to prove it's fixed!)
//   Tests for the fixed function are in invert.test.js.
