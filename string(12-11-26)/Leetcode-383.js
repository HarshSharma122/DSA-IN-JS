var canConstruct = function (ransomNote, magazine) {
  let mapRansom = new Map();
  let mapMagazine = new Map();

  for (const element of ransomNote) {
    let count = (mapRansom.get(element) || 0) + 1;
    mapRansom.set(element, count);
  }

  for (const element of magazine) {
    let count = (mapMagazine.get(element) || 0) + 1;
    mapMagazine.set(element, count);
  }

  
  for (const [key, value] of mapRansom) {

    if(!mapMagazine.has(key) || mapMagazine.get(key) < value){
        return false;
    }
  }

  return true;
};
let ransomNote ="aa";
let magazine ="aab"
console.log(canConstruct(ransomNote, magazine));
