function parseQueryString(queryString) {
  if (typeof queryString !== "string") {
    throw new TypeError("Expected a query string");
  }

  const queryParams = {};
  if (queryString.length === 0) {
    return queryParams;
  }

  for (const pair of queryString.split("&")) {
    if (pair.length === 0) continue;

    const equalsIndex = pair.indexOf("=");
    const key = equalsIndex === -1 ? pair : pair.slice(0, equalsIndex);
    const value = equalsIndex === -1 ? "" : pair.slice(equalsIndex + 1);
    queryParams[key] = value;
  }

  return queryParams;
}

module.exports = parseQueryString;
