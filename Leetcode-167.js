var twoSum = function (numbers, target) {
  let i = 0;
  let j = 1;

  while (i < numbers.length) {
    let diff = target - numbers[i]; // 150

    if (numbers[j] === diff) {
      return [i + 1, j + 1];
    }

    if (j === numbers.length - 1) {
      i++;
      j = i+1;
    } else {
      j++;
    }
  }
};

const numbers = [3,24,50,79,88,150,345];

target = 200;
console.log(twoSum(numbers, target));
