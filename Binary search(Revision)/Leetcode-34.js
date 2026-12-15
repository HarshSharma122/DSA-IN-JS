const lowerBoundIndex = (nums, target) => {
  let n = nums.length;
  let s = 0;
  let e = n - 1;

  let ans = -1;

  while (s <= e) {
    let mid = Math.floor(s + (e - s) / 2);

    if (nums[mid] === target) {
      ans = mid;
      e = mid - 1;
    } else if (nums[mid] > target) {
      e = mid - 1;
    } else {
      s = mid + 1;
    }
  }

  return ans;
};
const upperBoundIndex = (nums, target) => {
  let n = nums.length;
  let s = 0;
  let e = n - 1;

  let ans = -1;

  while (s <= e) {
    let mid = Math.floor(s + (e - s) / 2);

    if (nums[mid] === target) {
      ans = mid;
      s = mid + 1;
    } else if (nums[mid] > target) {
      e = mid - 1;
    } else {
      s = mid + 1;
    }
  }

  return ans;
};

const searchRange = (nums, target) => {
  let lowerBound = lowerBoundIndex(nums, target);
  let upperBound = upperBoundIndex(nums, target);

  let ans = [lowerBound, upperBound];

  return ans;
};

const nums = [5,7,7,8,8,10];
console.log(searchRange(nums, 6));
