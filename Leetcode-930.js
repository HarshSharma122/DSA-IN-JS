var numSubarraysWithSum = function (nums, goal) {
  let count = 0;

  let i = 0;
  let j = 0;

  let sum = 0;

  while (i < nums.length && j<nums.length) {
    sum = nums[i] + sum;

    if (sum === goal) {
      count++;
    }
    
    if (i === nums.length-1) {
        j++;
        i = j-1;
        sum = 0;
    }
    i++;
  }


  return count;
};

const nums = [0,0,0,0,0];
let goal = 0;

console.log(numSubarraysWithSum(nums, goal));
