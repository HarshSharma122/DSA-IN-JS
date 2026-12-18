var sumCounts = function (nums) {
  // now we use sliding window pattern

  let sumOfSqaure = 0;

  let set = new Set();

  let i = 0;
  let j = 0;
  while (j < nums.length) {
    if (!set.has(nums[i])) {
      set.add(nums[i]);
    }
    sumOfSqaure += set.size * set.size;
    if (i === nums.length - 1) {
      j++;
      i = j;
      set.clear();
    } else {
      i++;
    }
  }
  console.log(sumOfSqaure);
};

const arr = [1, 1];

console.log(sumCounts(arr));
/*
sumofSqaure === 1 +1 + 4 + 4 +  1+ 4 + 4 + 1+1 + 1


[5]

*/

/*
DRY run for [1,2,1]

sumOfSqaure  = 0 + 1 + 4 + 4 + 1 + 4 + 1

[1]


*/
