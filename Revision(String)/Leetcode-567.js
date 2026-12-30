var checkInclusion = function (s1, s2) {
  let map = new Map();

  for (const element of s1) {
    let count = (map.get(element) || 0) + 1;
    map.set(element, count);
  }

  let windowLength = s1.length;

  let map1 = new Map();
  for (let i = 0; i < windowLength; i++) {
    let count = (map1.get(s2[i]) || 0) + 1;
    map1.set(s2[i], count);
  }
  




};

let s1 = "ab";
let s2 = "eidboaoo";
console.log(checkInclusion(s1, s2));
