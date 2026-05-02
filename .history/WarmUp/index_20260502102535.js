// Search in a Array 

let arr = [21,32,12,123,43,5,4,544,3,-21]

function searchInArray(arr,x){
    for(let i = 0 ; i < arr.length ; i++){
        if (arr[i] === x ){
            return i 
        } else{
            return -1
        }
    }
}

console.log(searchInArray(-21))