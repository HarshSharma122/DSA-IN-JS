var replaceElements = function (arr) {
  let i = 1;

  let j = 0;
  while (j < arr.length) {

    if(j === arr.length-1){
        arr[j] = -1;
    }
    let max =arr[i];

    if(i<arr.length){
        for (let k = i; k < arr.length; k++) {
          if (max < arr[k]) {
            max = arr[k];
          }
        }
        arr[j] = max;
    }

    i++;
    j++;
  }

  return arr;
};

const arr = [17, 18, 5, 4, 6, 1];
console.log(replaceElements(arr));



