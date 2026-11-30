var numberOfSubarrays = function (nums, k) {
  let count = 0;

  let kcount = 0;

  let i = 0;
  let j = 0;

  while (i < nums.length && j < nums.length) {
    if(nums[i] % 2 != 0){
        kcount++;
    }
    if (kcount === k) {
        count++;
    }
    if (i === nums.length - 1) {
      j++;
      i = j - 1;
      kcount = 0;
    }
    i++;
  }

  return count;
};

const nums = [2,2,2,1,2,2,1,2,2,2];
let k = 2;
console.log(numberOfSubarrays(nums, k));
