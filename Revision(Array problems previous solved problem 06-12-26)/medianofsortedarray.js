const median = (nums1, nums2)=>{
    nums1.push(...nums2);


    nums1.sort((a, b)=>a-b);


    let sum = 0;

    for (let i = 0; i < nums1.length; i++) {
        sum += nums1[i];
    }

    return sum / nums1.length;
}



const nums1= [1,2];
const nums2 = [3,4];

console.log(median(nums1, nums2));


/*
   
  for (let i = 0; i < nums2.length; i++) {
    nums1.push(nums2[i]);
  }

  // using bubble sort you have to sort the array
  let n = nums1.length;
  for (let i = 0; i < nums1.length; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (nums1[j] > nums1[j + 1]) {
        let temp = nums1[j];
        nums1[j] = nums1[j + 1];
        nums1[j + 1] = temp;
      }
    }
  }

  

  let ans = -1;

  let s = 0;
  let e = n-1;

  if(nums1.length%2===0){
    // its means the condition is even

    let mid = Math.ceil(s + (e-s)/2);

    let firstElement = mid -1;

    ans = (nums1[mid] + nums1[firstElement]) /2;

    return ans;

  }
  if(nums1.length%2 != 0){
    // its means the condition is odd

    let mid = Math.ceil(s + (e-s)/2);
    ans = nums1[mid];

    return ans;

  }





*/