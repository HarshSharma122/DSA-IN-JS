var isSubsequence = function (s, t) {
    let ans = [];
    let output = [];
    let index = 0;
   getAllSubsequences(t, index,output, ans);


   
   const a = ans.join("[,]")

   console.log(a);
   
 
// return ans



};

const getAllSubsequences = (t,  index, output, ans) => {
  // base case
  if (index >= t.length) {
    ans.push([...output]);
    return;
  }

  // concept of include or exclude pattern

  let ch = t.charAt(index);
  // include
  output.push(ch);
  getAllSubsequences(t, index + 1, output, ans);

  // exclude
  output.pop();
  getAllSubsequences(t, index + 1, output, ans);
};


console.log(isSubsequence("abc", "ahbgdc"));
