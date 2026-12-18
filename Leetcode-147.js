var insertionSortList = function(head) {
    let n  = head.length;

    for(let i = 1; i<n; i++){
        let prev = i-1;

        let currValue= head[i];


        while(prev>=0 && currValue < head[prev]){
            head[prev+1] = head[prev];
            prev--;
        }
        head[prev+1] = currValue;
    }

    return head;

};



const arr = [4,2,1,3];
console.log(insertionSortList(arr));
