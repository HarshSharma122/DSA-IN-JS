const checkSubsequences = (arr, target) => {
  let index = 0;
  let sum = 0;

  let ans = subsequences(arr, sum, target, index);
  return ans;
};

const subsequences = (arr, sum, target, index) => {
  if (index >= arr.length) {
    if (sum == target) {
      return true;
    } else {
      return false;
    }
  }
  let exclude = subsequences(arr, sum, target, index + 1);
  let include = subsequences(arr, arr[index] + sum, target, index + 1);
  return exclude || include;
};

const arr = [1, 2, 3, 4];
console.log(checkSubsequences(arr, 7));
