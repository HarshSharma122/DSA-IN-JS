var addDigits = function (num) {
  let sum = 0;
  let ans = 0;

  if (Math.floor(num / 10) == 0) {
    return num;
  }

  while (Math.floor(num / 10) > 0) {
    let digit = num % 10; /// 1
    let first = Math.floor(num / 10); // 1

    sum = sum + digit + first; // 0  + 1 +1
    ans = sum;
    num = sum;
    sum = 0;
  }

  return ans;
};
console.log(addDigits(11));

/*
3 and 8


38 % 10 ----- 8

38 / 10 ---- 3



8 + 3 --- 11;


11 % 10--- 1

11 / 10 --- 1


2

2 % 10--- 2



38 --- 3 + 8 --- 11 -- 1+ 1---2


*/
