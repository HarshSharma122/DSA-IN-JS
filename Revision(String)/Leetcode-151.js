var reverseWords = function (s) {
  let newString = s.replace(/\s+/g, " ").trim();

  let newAns = newString.split(" ");

  let ans = [];

  for (let i = newAns.length - 1; i >= 0; i--) {
    ans.push(newAns[i]);
  }

  return ans.join(" ");
};

console.log(reverseWords(" my     name is harsh sharma "));
