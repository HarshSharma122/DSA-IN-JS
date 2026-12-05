var rob = function (nums) {

    let index = 0;
    const ans = solve(nums, index);
    return ans;
};


const solve = (nums, index)=>{

    // base case

    if(index>=nums.length){
        return 0;
    }


    // hm include krenge and exclude krenge 

    let includeAns = nums[index] + solve(nums, index+2);
    let excludeAns = 0 + solve(nums, index+1);
    let finalAns = Math.max(includeAns, excludeAns);
    return finalAns;

}

const nums = [1,2];

console.log(rob(nums));
