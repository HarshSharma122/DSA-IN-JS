// var numberOfSubstrings = function (s) {
//   const nums = s.split(""); // O(n)
//   let newArr = [];
//   let count = 0;

//   for (let i = 0; i < nums.length; i++) {
//     for (let j = i + 1; j <= nums.length; j++) {
//       newArr.push(nums.slice(i, j));
//     }
//   }

//   for (let i = 0; i < newArr.length; i++) {
//     if (
//       newArr[i].includes("a") &&
//       newArr[i].includes("b") &&
//       newArr[i].includes("c")
//     ) {

//        count++;
//     }
//   }

//   return count;
// };

// console.log(numberOfSubstrings("abc"));

var numberOfSubstrings = function (s) {
  let n = s.length;

  if (n < 3) {
    return 0;
  }

  let count = 0;

  let j = 0;

  const newArr = new Array(3).fill(0);

  for (let i = 0; i < n; i++) {
    let index = s.charCodeAt(i) - 97;
    newArr[index]++;

    while (newArr[0] > 0 && newArr[1] > 0 && newArr[2] > 0) {
      count += n - i;

      let indexStarting = s.charCodeAt(j) - 97;
      newArr[indexStarting]--;


      j++;
    }
  }

  return count;
};

console.log(numberOfSubstrings("abcabc"));
