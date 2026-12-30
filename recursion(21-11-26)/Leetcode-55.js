var canJump = function (nums) {
  



    
};


const nums = [2, 3, 1, 1, 4];
console.log(canJump(nums));

/*
var canJump = function (nums) {
  for (let i = 0; i < nums.length; i++) {
    let ans = jump(nums, i + 1, nums[i]);
    if (ans == true) {
      return true;
    } else {
      continue;
    }
  }

  return false;
};

const jump = (nums, index, element) => {
  let count = 0;
  const arr = new Array(nums.length).fill(false);
 
  for (let i = index; i < nums.length; i++) {
    if (count != element) {
      count++;
      arr[i] = true;
    }
  }

  if (arr[nums.length - 1] === true) {
    return true;
  } else {
    return false;
  }
};

const nums = [0,2,3]
console.log(canJump(nums));



*/
