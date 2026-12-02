const fs = require('fs');

//read input from text files for day 9
const input = fs.readFileSync('./text files/day09-input.txt', 'utf8');
//separate each line
const lines = input.trim().split(/\r?\n/).map(Number);

let sumFound = false;
let end = 25
let invalidNum = 0;

//i is used as the range value for every 25 numbers we go through
for(let i = end; i<lines.length; i++){
    sumFound = false;
    //start value for each iteration
    for(let j = i - end; j<i; j++){
        //go through other numbers in array to find sum
        for(let z = j + 1; z < i; z++){

            //check if two numbers sum up to the 25th number in current iteration
            //if so get out of k loop
            if(lines[j] + lines[z] === lines[i]){
                sumFound = true;
                break;
            }
        }//end z loop
        //if sum was found so get out of j loop
        if(sumFound){
            break;
        }

    }//end j for loop
    //if a pair with the sum of the last current 25th number wasnt found then thats
    //the number we were looking for and end all loops
    if(!sumFound){
        invalidNum = lines[i];
        console.log(invalidNum);
        break;
    }
}//end i for loop

let sum = 0;
let array = [];
for(let i = 0; i<lines.length; i++){
    //find continuous list of numbers that sum up to the invalid number
    for(let j = i; j<lines.length; j++){
        sum += lines[j];
        //store current list of numbers into an array
        array[j] = lines[j];
        //if sum of current list goes over the invalid number value then reset array holding
        //current list and reset the current sum
        if(sum > invalidNum){
            sum = 0;
            array = [];
            break;
        }
        //if sum of current list equals the invalid number then we found the continuous list so
        //break from all loops;
        if(sum === invalidNum){
            break;
        }
    }//end j for loop
    //found continuous list so break from list
    if(sum === invalidNum){
            break;
    }
}//end i for loop

let max = 0;
let min = sum;

//go through array created from continuous list to find the lowest and highest values in the array
for(let i = 0; i<array.length; i++){
    //find lowest value from continuous list array
    if(array[i] < min){
        min = array[i];
    }
    //find highest value from continuous list array
    if(array[i] > max){
        max = array[i];
    }
}

//find the sum of the lowest and highest value from the continuous list array
let sum1 = min + max;
console.log(sum1);
