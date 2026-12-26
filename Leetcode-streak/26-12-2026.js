var toggleLightBulbs = function (bulbs) {
  let set = new Set();

  for (const element of bulbs) {
    if (!set.has(element)) {
      set.add(element);
    } else {
      set.delete(element);
    }
  }

  return [...set].sort((a, b) => a - b);
};
