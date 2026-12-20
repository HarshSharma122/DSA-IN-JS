var groupAnagrams = function (strs) {
  const set = new Set();
  const newSet = new Set();

  const newArr = [];

  if (strs.length == 1) {
    newArr.push(strs);
    return newArr;
  }
  let i = 0;
  let j = 1;

  while (i < strs.length) {
    if (newSet.has(strs[i])) {
      i++;
    }
    if (strs[i].length === strs[j].length) {
      let isValid = isAnagram(strs[i], strs[j]);
      if (isValid) {
        set.add(strs[i]);
        set.add(strs[j]);
      }
      
    }
    if (j === strs.length - 1) {
      i++;
      j = 0;

      for (const element of set) {
        newSet.add(element);
      }
      newArr.push([...set]);
      set.clear();
    } else {
      j++;
    }
  }

  return newArr;
};

const isAnagram = (s, t) => {
  const map1 = new Map();

  const map2 = new Map();

  for (const element of s) {
    let count = (map1.get(element) || 0) + 1;
    map1.set(element, count);
  }
  for (const element of t) {
    let count = (map2.get(element) || 0) + 1;
    map2.set(element, count);
  }

  for (const [key, value] of map1.entries()) {
    if (map2.get(key) != value) {
      return false;
    }
  }
  return true;
};

/*
set==== {eat, tea, ate}

newArr= [["eat", "tea", "ate"], ]

*/
const strs = ["listen", "silent", "enlist", "rat", "tar", "art", "hello", "world", "", "a"];

console.log(groupAnagrams(strs));

/*
sbse phele hmko ek ek element pr jana pfega like 

eat------


*/
