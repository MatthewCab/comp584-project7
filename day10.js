const fs = require('fs');

//read input from text files for day 10
const input = fs.readFileSync('./text files/day10-input.txt', 'utf8');
//separate each line
const values = input.trim().split(/\r?\n/).map(Number);

let currentVolt = 0;
let maxVolt = 0;
let difference = 0;
let oneVolt = 0;
let threeVolt = 0;

//find highest voltage value
for(let i = 0; i<values.length; i++){
    if(values[i] > maxVolt){
        maxVolt = values[i];
    }
}

//add built-in joltage adapter
values.push(maxVolt + 3);
//sort list in ascending order
values.sort((a, b) => a - b);

//go through list to find differences
for(let i = 0; i<values.length; i++){
    difference = values[i] - currentVolt;
    //if difference is 1 then increase the count for # of one volt differences
    if(difference === 1){;
        oneVolt++;
    }
    //if difference is 3 then increase the count for # of three volt differences
    else if(difference === 3){
        threeVolt++;
    }
    //use this to cycle through different values
    currentVolt = values[i];
}//end i for loop

//find product of # of one volt differences and # of three volt differences
let product = oneVolt * threeVolt;
console.log(product);

//part 2
let array = [];

//outlet has 1 start
array[0] = 1;

//go through each adapter
for(let i = 0; i < values.length; i++){
    //see how many ways to reach current adapter from one volt, two volts, or three volts
    //use || 0 to help ignore adapters that aren't possible ways or if a index is undefined
    array[values[i]] =
    (array[values[i] - 1] || 0) + 
    (array[values[i] - 2] || 0) + 
    (array[values[i] - 3] || 0);
}

//display all posible ways and take into account device adapter
console.log(array[maxVolt + 3]);