var frequencySort = function (s) {
  let newArr = [];
  let map = new Map();
  
  let key1 = "";
  for (const element of s) {
    let count = (map.get(element) || 0) + 1;
    map.set(element, count);
  }

  let n= map.size;
  let j = 0;
  while (j < n) {
    let max = -Infinity;
    for (const [key, value] of map.entries()) {
      if (value > max) {
        max = value;
        key1 = key;
      }
    }

    for (let i = 1; i <= max; i++) {
      newArr.push(key1);
    }

    map.delete(key1);
    j++;
  }

  return newArr;
};

console.log(frequencySort("treefff"));
