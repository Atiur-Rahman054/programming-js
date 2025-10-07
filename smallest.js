/**
 * function to find smallest number from an array
 */

function smallArr(numbers){
    let small = numbers[0];
    for (number of numbers){
        if(number < small){
            small = number;
        }
    }
    return small;
}

const array = [50, 20, 60, 40, 10, 30];
const result = smallArr(array);
console.log("The smallest number of array is ", result);