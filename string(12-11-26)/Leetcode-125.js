var isPalindrome = function (s) {
  let removeSpace = s.toLowerCase().replace(/[^a-zA-Z0-9]/g, "");

  let newArr = removeSpace.split("");

  let i = 0;

  let j = newArr.length - 1;

  while (i <= j) {
    let temp = newArr[i];
    newArr[i] = newArr[j];
    newArr[j] = temp;
    i++;
    j--;
  }

  return removeSpace === newArr.join("");
};
let s = "0P";

console.log(isPalindrome(s));
