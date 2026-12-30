var removeOccurrences = function (s, part) {
    
    while (s.includes(part)) {
        let index = s.indexOf(part); // it will give me the position of first occurence of a substring
        s = s.substring(0, index) + s.substring(index + part.length);
    }


};

let s = "daabcbaabcbc";
let part = "abc";
console.log(removeOccurrences(s, part));
