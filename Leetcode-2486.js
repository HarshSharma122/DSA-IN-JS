var appendCharacters = function (s, t) {
  let i = 0;
  let j = 0;

  let ans = 0;
  while (i < s.length && j < t.length) {
    if (s.charAt(i) === t.charAt(j)) {
      j++;
    }
    i++;
  }

  ans = t.length - j;

  console.log(ans);
};
let s = "coaching";
let t = "coding";
console.log(appendCharacters(s, t));
