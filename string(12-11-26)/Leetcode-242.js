var isAnagram = function (s, t) {
  // t is anagram of s or not if yes then return true then false;

  const mapS = new Map();

  const mapT = new Map();

  const sArray = s.split("");
  const tArray = t.split("");

  for (const element of sArray) {
    let count = (mapS.get(element) || 0) + 1;
    mapS.set(element, count);
  }
  for (const element of tArray) {
    let count = (mapT.get(element) || 0) + 1;
    mapT.set(element, count);
  }

  if (mapS.size != mapT.size) return false;

  for (const [key, value] of mapS.entries()) {
    if (!mapT.has(key) || mapT.get(key) != value) {
      return false;
    }
  }

  return true;
};

let s = "anagram";
let t = "nagaram";

console.log(isAnagram(s, t));
