// i want to find all subset

var canPartition = function (nums) {
    let totalSum = 0;

    for (let i = 0; i < nums.length; i++) {
        totalSum += nums[i];
    }
    let findSum = Math.floor(totalSum /2);
};

const arr = [1, 5, 11, 5];
console.log(canPartition(arr));
