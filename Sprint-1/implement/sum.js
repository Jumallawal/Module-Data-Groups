function sum(elements) {
  if (!Array.isArray(elements)) return 0;

  return elements.reduce((total, element) => {
    return typeof element === "number" && Number.isFinite(element)
      ? total + element
      : total;
  }, 0);
}

module.exports = sum;
