const fs = require("fs");
const path = require("path");

function parseChanges(input) {
  if (Array.isArray(input)) {
    return input.map((value) =>
      typeof value === "string" ? Number(value.trim()) : value
    );
  }

  return String(input ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((value) => Number(value));
}

function calculateFrequency(input) {
  return parseChanges(input).reduce((frequency, change) => {
    return Number.isFinite(change) ? frequency + change : frequency;
  }, 0);
}

function findFirstRepeatedFrequency(input) {
  const changes = parseChanges(input);
  if (changes.length === 0) return null;

  const seen = new Set([0]);
  let frequency = 0;
  let index = 0;

  while (true) {
    const change = changes[index % changes.length];
    frequency += Number.isFinite(change) ? change : 0;

    if (seen.has(frequency)) return frequency;
    seen.add(frequency);
    index += 1;
  }
}

function solve(input) {
  return {
    partOne: calculateFrequency(input),
    partTwo: findFirstRepeatedFrequency(input),
  };
}

module.exports = solve;
module.exports.solve = solve;
module.exports.calculateFrequency = calculateFrequency;
module.exports.findFirstRepeatedFrequency = findFirstRepeatedFrequency;

if (require.main === module) {
  const inputPath = path.join(__dirname, "input.txt");
  const input = fs.readFileSync(inputPath, "utf8");
  console.log(solve(input));
}
