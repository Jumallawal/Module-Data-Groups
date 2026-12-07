function countFrequencies(list) {
  const frequencies = new Map();
  for (let num of list) {
    if (typeof num !== "number") {
      continue;
    }

    frequencies.set(num, (frequencies.get(num) || 0) + 1);
  }

  return frequencies;
}

function findMode(frequencies) {
  let maxFrequency = 0;
  let mode;
  for (const [num, frequency] of frequencies) {
    if (frequency > maxFrequency) {
      mode = num;
      maxFrequency = frequency;
    }
  }

  return maxFrequency === 0 ? NaN : mode;
}

function calculateMode(list) {
  return findMode(countFrequencies(list));
}

module.exports = calculateMode;
