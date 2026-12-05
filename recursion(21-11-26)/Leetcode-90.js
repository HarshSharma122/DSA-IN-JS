var subsetsWithDup = function (nums) {
  let subset = [];

  let output = [];

  let index = 0;

  nums.sort((a, b) => a - b);

  subsetFn(nums, subset, output, index);

  return subset;
};

const subsetFn = (nums, subset, output, index) => {
  subset.push([...output]);

  // main logic
  // include
  for (let i = index; i < nums.length; i++) {
    if (i > index && nums[i] === nums[i - 1]) {
      continue;
    }

    output.push(nums[i]);
    subsetFn(nums, subset, output, i + 1);

    // exclude
    output.pop();
  }
};

const nums = [1, 2, 2];

console.log(subsetsWithDup(nums));
