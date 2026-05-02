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

let arr1 = [21,3,23,-43,-32,-4]

function FindNegativeNumbers(arr){
    let count = 0 
    for (let i = 0 ; i < arr.length ; i++){
        if(arr1[i] < 0 ) {
            count++
        }
    }
    return count
}

console.log(FindNegativeNumbers(arr1))

//Find the Largest Number

let arr2 = [21,23,43,445,54,54,-23]

function FindLargestNumber(arr2){
    let num = 0 
    for(let i = 0 ; i < arr.length ; i++) {
        if(arr2[i] > num){
            num = arr2[i]
        }
    }
    return num
}

console.log(FindLargestNumber(arr2))


