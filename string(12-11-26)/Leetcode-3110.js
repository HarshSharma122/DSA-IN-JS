var scoreOfString = function (s) {
  let i = 0;
  let j = 1;

  let ans = 0;

  while (j < s.length) {
    ans += Math.abs(s.charCodeAt(i) - s.charCodeAt(j));
    i++;
    j++;
  }

  return ans;
};

console.log(scoreOfString("zaz"));
