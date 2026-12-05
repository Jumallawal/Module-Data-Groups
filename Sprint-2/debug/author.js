// Predict and explain first...

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

// Issue: plain objects are not iterable, so for...of cannot loop over author directly.
for (const value of Object.values(author)) {
  console.log(value);
}
// Change made: Object.values(author) provides an iterable array of the object's property values.
