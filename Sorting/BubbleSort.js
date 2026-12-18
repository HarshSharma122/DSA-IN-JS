const bubbleSort = (nums) => {
  for (let i = 0; i < nums.length; i++) {

    for (let j = 0; j < nums.length - i - 1; j++) {
        if(nums[j]>nums[j+1]){
            let temp = nums[j];
            nums[j] = nums[j+1];
            nums[j+1] = temp;
        }
    }
  }

  return nums;
};

const nums = [4, 5, 1, 9, 10, 6];
console.log(bubbleSort(nums));
