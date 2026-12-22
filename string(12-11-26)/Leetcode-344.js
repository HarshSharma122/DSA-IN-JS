/*
whenEver topic is to revers the element into the array always remenber is pattern is two pointer approach

*/

var reverseString = function (s) {
  let n = s.length - 1;
  let i = 0;
  let j = n;

  while (i <= j) {
    let temp = s[i];
    s[i] = s[j];
    s[j] = temp;

    i++;
    j--;
  }


  console.log(s);
  
};

const s = ["H","a","n","n","a","h"]
console.log(reverseString(s));
