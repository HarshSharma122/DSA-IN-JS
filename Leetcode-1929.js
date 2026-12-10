var getConcatenation = function(nums) {
    

    const newArr = [];

    let i=0;

    let j=0;


    while (j<2) {
        newArr.push(nums[i]);
        if(i===nums.length-1){
            i=0;
            j++;
        }
        else{
            i++;
        }
        
    }


    return newArr;
};


const nums = [1,3,2,1]
console.log(getConcatenation(nums));
