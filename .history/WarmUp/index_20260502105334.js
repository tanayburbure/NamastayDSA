// Search in a Array 

let arr = [21,32,12,123,43,5,5,54,544,3,-21]

function searchInArray(arr,x){
    let result = []
    for(let i = 0 ; i < arr.length ; i++){
        if (arr[i] === x ){
            result.push(i)
        }
    } 
    return result.length ? result : -1
}

console.log(searchInArray(arr,5))


//Find Negative Numbers in array

let 