/// O(n)

var singleNumber = function (nums) {
  const newArr = [];

  const map = new Map();

  for (const element of nums) {
    let count = (map.get(element) || 0) + 1;

    map.set(element, count);
  }

  for (const [key, value] of map.entries()) {
    if (value === 1) {
      newArr.push(key);
    }
  }

  return newArr;
};

const nums = [1, 2, 1, 3, 2, 5];

console.log(singleNumber(nums));
