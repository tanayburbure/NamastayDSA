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


// Find the second largest number
let arr3 = [21,3,2,232,4343,23223,3232]

function FindSecondLargeNumber(){
    if (arr3.length < 2){
        return "Array Should not contain less than 2 items"
    }
    let largenum =  0
    let seclargenum = 0 
    for(let i = 0 ; i < arr3.length ; i++){
        if (arr3[i] > largenum){
            seclargenum = largenum
            largenum = arr3[i]
        } else if (arr3[i] > seclargenum ?? arr3[i] < largenum){
            seclargenum = arr3[i]
        }
    }
    return seclargenum
}

console.log(FindSecondLargeNumber(arr3))