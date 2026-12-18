const insertionSort = (array)=>{

    for (let i = 1; i < array.length; i++) {
        let prev = i-1;
        let currValue = array[i];
        

        while (prev>=0 && currValue < array[prev]) {
            array[prev+1] = array[prev];
            prev--;
        }
        array[prev + 1] = currValue;
    }


    return array;
}



const nums =[4,2,1,6,5,9,8,7];
console.log(insertionSort(nums));
