const nextPermutation = (nums) => {
  // when you want to calculate the next permutattion
  // first step is to find the pivot
  /// second hota h ki if any element in right side is greater than pivot then swap

  // swap from pivot+1 to n

  let pivot = -1;

  let n = nums.length;

  for (let i = n - 1; i >= 0; i--) {
    if (nums[i] > nums[i - 1]) {
      pivot = i-1;
      break;
    }
  }

  for (let i = n - 1; i > pivot; i--) {
    if (nums[i] > nums[pivot]) {
      let temp = nums[pivot];
      nums[pivot] = nums[i];
      nums[i] = temp;

      break;
    }
  }

  let i = pivot + 1;
  let j = n - 1;

  while (i <= j) {
    let temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
    i++;
    j--;
  }

};

const nums = [1, 2, 3, 6, 5, 4];
console.log(nextPermutation(nums));
