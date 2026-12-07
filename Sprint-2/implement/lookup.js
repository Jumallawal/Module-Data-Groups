function createLookup(countryCurrencyPairs) {
  if (!Array.isArray(countryCurrencyPairs)) {
    throw new TypeError("Expected an array of country-currency pairs");
  }

  return Object.fromEntries(countryCurrencyPairs);
}

module.exports = createLookup;
