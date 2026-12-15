// i want to remove all vowels from the string


// a, e, i, o, u



// Basic Approach


//  this is brute force appraoch

// time complexity: O(n)
// space complexity : O(n)



const removeVowels =(s)=>{

    const arr = [];
    for (let i = 0; i < s.length; i++) {
        if(s.charAt(i) == "a" || s.charAt(i) == "e"|| s.charAt(i) == "i" || s.charAt(i) == "o" || s.charAt(i) == "u"){
            continue;
        }

        arr.push(s.charAt(i));
        
    }

    return arr.join("");
   
}
console.log(removeVowels("welcome to geeksforgeeks")); 
