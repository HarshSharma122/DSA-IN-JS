var mergeAlternately = function (word1, word2) {
  let i = 0;
  let j = 0;
  let ans = "";

  while (i < word1.length || j < word2.length) {
    ans += word1.charAt(i);
    ans += word2.charAt(j);
    i++;
    j++;
  }

  return ans;
};
let word1 = "ab";

let word2 = "pqrs";

console.log(mergeAlternately(word1, word2));
/*

apbq
*/
