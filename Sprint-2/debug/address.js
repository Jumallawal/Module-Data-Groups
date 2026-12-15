// Predict and explain first...

// This code should log out the houseNumber from the address object
// but it isn't working...
// Fix anything that isn't working

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};

// Issue: interpolating the whole object prints undefined; use its houseNumber property.
console.log(`My house number is ${address.houseNumber}`);
// Change made: access address.houseNumber to log the requested value.
