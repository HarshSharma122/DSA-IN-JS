var stringMatching = function (words) {
  const set = new Set();
  let i = 0;
  let j = 1;

  while (i < words.length) {
    if (words[i].length < words[j].length) {
      let ans = check(words[i], words[j]);
      if (ans) {
        set.add(words[i]);
      }
    }

    if (j === words.length - 1) {
      i++;
      j = 0;
    } else {
      j++;
    }
  }

  return [...set]
};

// check s is a substring of t or not
// subsequence is something when you create a string by removing or add something

// 
const check = (s, t) => {
  let i = 0;
  let j = 0;

  while (i < s.length && j < t.length) {
    if (t.includes(s)) {
      i++;
    }
    j++;
  }

  return i === s.length;
};

const words = ["blue","green","bu"]

console.log(stringMatching(words));

/*

if i want to check that this particular words is a substring of another word or not
let s = "mass"
let t = "as"
so the question is t is a substring of s or not
i know that substring ka mtlb h ki contiguous sequence of words
let i = 0; // for s
let j = 0; // for t
1 && 1 --- 1
1 && 0 ---- 0
0 && 0 --- 0
0 && 1 --- 0
while(i<s.length && j<t.length){
if(s[i] === t[j]){
j++;
}
i++;
}
return j===t.length
*/

// one by one jayenge
// mass i = 0;
// j = 1;

// as
// for checking that as is a sunstring of mass or not we build a function check for substring

// if return true then push ionto array

/// const sunstringArray = [as, ]

// mass --- as , hero, superhero
// as --- if a word is greater then a compare word then this is not a substring
//














/*

what is the difference between substring or subsequences
substring is made up of contiguous 
subsequence is made up from non contiguous

example

as is a substring of mass also subsequence of mass

but bu is not a substring of blue but subsequence of blue


mtlb jo number kisi ka substring h bo subsquence toh already hoga but jo subsuence h bo substring ho bo conform nhi h 

*/