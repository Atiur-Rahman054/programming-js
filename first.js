// const name = "Hello world";
// console.log(name);
// const mark = 50;
// if(mark >= 80){
//     console.log("Your grade is A+"); 
// }
// else if(mark >= 70){
//     console.log("Your grade is A");
// }
// else if(mark >=60){
//     console.log("Your grade is A-");
// }
// else{
//     console.log("You are fail");
// }

// for(let i = 1; i <= 10; i++){
//     if(i % 2 !== 0){
//         console.log(i);
//     }
// }
// for(let i = 10; i > 0; i--){
//     console.log(i);
// }

// let i = 5;
// while(i < 55){
//     if(i % 5 === 0){
//         console.log(i);
//     }
//     i += 5;
// }
// const marks = [50, 60, 65, 70, 80];
// console.log(marks.length);
// for (let mark of marks){
//     console.log(mark);
// }
// const frineds = ['Mark', 'Elon', 'Bill', 'Waren'];
// for(let i = 0; i < frineds.length; i++){
//     console.log(frineds[i]);
// }
// console.log(frineds.length);

// const number = [1, 2, 3, 4, 5, 6, 7];
// console.log(number.reverse());
// for(let i = number.length - 1; i >= 0; i--){
//     console.log(number[i]);
// }

// function arraySum(numbers){
//     let sum = 0;
//     for (const number of numbers){
//         sum = sum + number;
//     }
//     return sum;
// }
// const numbers = [5, 10, 15, 20, 50];
// const sum = arraySum(numbers);
// console.log(sum);

// function evenarray(numbers){
//     const evens = [];
//     for (const number of numbers){
//         if (number % 2 === 0){
//            evens.push(number);
//         }
//     }
//     return evens;
// }
// const numarray = [2, 3, 5, 4];
// const result = evenarray(numarray);
// console.log(result);

//function an array element avg
//function an array odd element avg
// function oddavg(numbers){
//     const odds = [];
//     for(const number of numbers){
//         if(number % 2 !== 0){
//             odds.push(number);
//         }
//     }
//     let sum = 0;
//     for(const number of odds){
//         sum = sum + number;
//     }
//     const count = odds.length;
//     const result = sum / count;
//     return result;
// }

// const numbers = [20, 33, 39, 24, 57, 80, 20, 25];
// const avg = oddavg(numbers);
// console.log(avg);

//remove duplicate element from an array
// function noDuplicate(numbers){
//     const unique = [];
//     for(const item of numbers){
//         if(unique.includes(item) === false){
//             unique.push(item);
//         }
//     }
//     return unique;
// }

// const numbers = [10, 20, 10, 30, 30, 20, 10, 40];
// const uniquearr = noDuplicate(numbers);
// console.log(uniquearr);

//find the big number from an array

// function maxArr(numbers){
//     let max = numbers[0];
//     for(const number of numbers){
//         if(number > max){
//             max = number;
//         }
//     }
//     return max;
// }
// const numbers = [20, 10, 50, 20, 100, 50, 40, 80];
// const max = maxArr(numbers);
// console.log(max);