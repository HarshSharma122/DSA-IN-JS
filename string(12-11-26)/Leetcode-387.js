var firstUniqChar = function(s) {
    const map = new Map();
    for (let i = 0; i < s.length; i++) {
        if(!map.has(s[i])){
            map.set(s[i], []);
        }
        map.get(s[i]).push(i); 
    };

    for (const [key,value] of map.entries()) {
        if(value.length==1){
            return value[0];
        }
    }
    return -1;
}
console.log(firstUniqChar("aabb"));