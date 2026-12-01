const fs = require('fs');

//read input from text files for day 2
const input = fs.readFileSync('./text files/day03-input.txt', 'utf8');
//separate each line
const spaces = input.trim().split(/\r?\n/);

let treesEncountered = 0;
let i = 0;

//go through each line
for (let row = 1; row<spaces.length; row++) {
    //uses this to check encounters for slope right 3 down 1
    //% will allow us to wrap around the provided input
    //if i goes over the length of the row then we use the
    //remainder from (i+3) / spaces[row].length in order to loop
    i = (i+3) % spaces[row].length;
    if (spaces[row][i] === '#') {
        treesEncountered++;
    }
}
//Print count of # of trees encountered
console.log(treesEncountered);

//Part 2
//function to go through different slope values
function slope(i,z,spaces){
    //go through each line
    encountered = 0;
    for (let row = 1; row<spaces.length; row++) {
        //uses this to check encounters for slope right z down 1
        //% will allow us to wrap around the provided input
        //if i goes over the length of the row then we use the
        //remainder from (i+3) / spaces[row].length in order to loop
        i = (i+z) % spaces[row].length;
        if (spaces[row][i] === '#') {
            encountered++;
        }
    }
    return encountered;
}

//call the method with each different slope value
slopeOne = slope(i=0, z=1, spaces);
slopeTwo = slope(i=0, z=5, spaces);
slopeThree = slope(i=0, z=7, spaces);

//this is for slope right 1 down 2 
//so each row increases by 2 in the for loop
slopeFour = 0;
i=0;
for (let row = 2; row<spaces.length; row+=2) {
    //uses this to check encounters for slope right z down 1
    //% will allow us to wrap around the provided input
    //if i goes over the length of the row then we use the
    //remainder from (i+3) / spaces[row].length in order to loop
    i = (i+1) % spaces[row].length;
    if (spaces[row][i] === '#') {
        slopeFour++;
    }
}

//multiply all slopes together
multipliedTogether = slopeOne * slopeTwo * slopeThree * slopeFour * treesEncountered;
console.log(multipliedTogether);