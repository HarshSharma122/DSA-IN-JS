var reverseVowels = function (s) {
  const arr = [];

  for (let i = 0; i < s.length; i++) {
    if (
      s.charAt(i) == "a" ||
      s.charAt(i) == "e" ||
      s.charAt(i) == "i" ||
      s.charAt(i) == "o" ||
      s.charAt(i) == "u" ||
      s.charAt(i) == "A" ||
      s.charAt(i) == "E" ||
      s.charAt(i) == "I" ||
      s.charAt(i) == "O" ||
      s.charAt(i) == "U"
    ) {
      arr.push(s.charAt(i));
      s = s.replace(s.charAt(i), "_");
    }
  }

  arr.reverse((a, b) => a - b);

  const arrrr = s.split("");

  let j = 0;

  for (let i = 0; i < arrrr.length; i++) {
    if (arrrr[i] == "_") {
      arrrr[i] = arr[j];
      j++;
    }
  }

  return arrrr.join("");
};

console.log(reverseVowels(" "));

// l e e t c o d e
// e e o e

// e o e e

// l "e" "o" t c "e" d "e"

// leotcede
/*
let arr = [];

for(let i=0; i<s.length; i++){
if(s.charAt("a")||s.charAt("e")||s.charAt("i")||s.charAt("o")||s.charAt("u")||s.charAt("A")||s.charAt("E")||s.charAt("I")||s.charAt("O")||s.charAt("U")){
arr.push(s.charAt(i));
s.replce(i, );
}

}

*/
