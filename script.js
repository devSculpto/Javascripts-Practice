function bubbleSort() {
    let size = prompt("Enter the Size of Arrays : ");
    let arr = new Array(size);
    for(let i = 0; i < size; i++){
        arr[i] = prompt(`Enter Elements of ${i} index : `);
    }
    for(let turn = 0; turn < arr.length -1; turn++){
       for(let i = 0; i < arr.length-1; i++){
          if(arr[i] > arr[i+1] ) {
            let temp = arr[i];
            arr[i] = arr[i+1];
            arr[i+1] = temp;
          }

        }
   }
   arr.forEach(element => {
     console.log(element);
   });
}
// bubbleSort();

function selectionSort() {
    let size = prompt("Enter the size of Arrays :");
    let arr = new Array(size);
    for(let i = 0; i < size; i++){
        arr[i] = prompt(`Enter Elements of ${i} index :`);
    }
    
    for(let turn = 0; turn < arr.length -1; turn++){
        let minPos = turn;
        for(let i = turn+1; i < arr.length; i++){
            if(arr[minPos] > arr[i]) {
                minPos = i;
            }
        }
            let temp = arr[minPos];
            arr[minPos] = arr[turn];
            arr[turn] = temp;
    }

    console.log("Sorted Arrays : ");
    arr.forEach(element => {
        console.log(element);
    });

}
// selectionSort();

function inbuildSort() {
     let size = Number(prompt("Enter the size of Arrays :"));
    let arr = new Array(size);
    for(let i = 0; i < size; i++){
        arr[i] = Number(prompt(`Enter Elements of ${i} index :`));
    }
    arr.sort();
    arr.forEach(ele => console.log(ele));   
}
// inbuildSort();