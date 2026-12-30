var kthDistinct = function (arr, k) {
    let map = new Map();

    const newArr = [];

    for (const element of arr) {
        let count = (map.get(element) || 0) + 1;
        map.set(element, count);
    }

    for (const [key, value] of map.entries()) {
        if (value === 1) {
            newArr.push(key);
        }
    }

    if (newArr.length < k) {
        return "";
    }
    else {
       return newArr[k-1];
    }


};