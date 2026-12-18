const SearchInsert = (arr,target)=>{
    let n =  arr.length;
    let s= 0;
    let e = n-1;
    let ans = arr.length;
    while (s<=e) {
        let mid = Math.floor(s + (e-s)/2)
        

        if(arr[mid] >= target){
            ans = mid;
            e = mid - 1;
        }
        else{
            s = mid+1;
        }

    }


    return ans;


}

const arr= [1,3,5,6];

console.log(SearchInsert(arr, 10));
