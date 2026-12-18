const selection = (array)=>{
    for (let i = 0; i < array.length; i++) {
        let minIndex = i;
        for (let j = i+1; j < array.length; j++) {
            if(array[j] < array[minIndex]){
                minIndex = j;
            }            
        }

        let temp = array[i];
        array[i] = array[minIndex];
        array[minIndex] = temp;
    }


    return array;
}

const array = [4,1,3,6,7,8,2];
console.log(selection(array));
