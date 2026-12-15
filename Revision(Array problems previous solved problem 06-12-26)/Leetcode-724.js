var pivotIndex = function(nums) {
    let leftSum = [];
    let rightSum = [];

    let n = nums.length;


    leftSum[0] = nums[0];


    for (let i = 1; i < nums.length; i++) {
        leftSum[i] = leftSum[i-1] + nums[i]
    }
    rightSum[n-1] = nums[n-1]
    for (let i = n-2; i >=0; i--) {
        rightSum[i] = rightSum[i+1]+ nums[i];
    }


    console.log(rightSum);
    console.log(leftSum);
    



    for (let i = 0; i < n;  i++) {
        if(rightSum[i] === leftSum[i]){
            return i;
        }        
    }
    

    return -1;


   
};

const nums = [1,7,3,6,5,6];
console.log(pivotIndex(nums));
