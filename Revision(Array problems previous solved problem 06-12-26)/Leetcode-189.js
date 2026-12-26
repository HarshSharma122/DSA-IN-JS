var rotate = function (nums, k) {
  let i = 0;
  let j = nums.length - 1;
  if (k == 0) {
    return nums;
  }
  let convert = k % nums.length;
  while (i < convert) {
    let swap = nums[i];
    nums[i] = nums[j];
    nums[j] = swap;
    i++;
    j--;
  }
  let first = 0;
  let firstLast = convert - 1;
  reverse(nums, first, firstLast);
  let second = convert;
  let secondLast = nums.length - 1;
  reverse(nums, second, secondLast);
  return nums;
};
const reverse = (nums, i, j) => {
  while (i <= j) {
    let temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
    i++;
    j--;
  }
};
const nums = [1, 2];
let k = 0;

// console.log(k % nums.length);

console.log(rotate(nums, k));
