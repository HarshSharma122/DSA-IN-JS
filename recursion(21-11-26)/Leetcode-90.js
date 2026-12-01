var subsetsWithDup = function (nums) {
  let ans = [];
  let output = [];
  let index = 0;


  getAllSubsequences(nums, index, output, ans);


  return ans.sort();
};

const getAllSubsequences = (nums, index, output, ans) => {
  // base case
  if (index >= nums.length) {
    ans.push([...output]);
    return;
  }

  // concept of include or exclude pattern

  let value = nums[index];
  // include
  output.push(value);
  getAllSubsequences(nums, index + 1, output, ans);

  // exclude
  output.pop();
  getAllSubsequences(nums, index + 1, output, ans);
};

const nums = [1,2,2];

console.log(subsetsWithDup(nums));
