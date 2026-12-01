const fs = require('fs');

//read input from text files for day 6
const input = fs.readFileSync('./text files/day06-input.txt', 'utf8');
//separate each passport
const questions = input.trim().split(/\r?\n\s*\r?\n/);

function count(array){
    let temp = '';
    let yesCount = 0;
    //if theres a duplicate value in the array do not increase count
    for(let i=0; i<array.length; i++){
        if(array[i] !== temp){
            yesCount++;
            temp = array[i];
        }
    }
    return yesCount;
}

let idArray = [];

//from the text file organize each batch of answered questions into an array
const batches = questions.map(group => {
    return group.replace(/\r?\n/g, '').split('').sort().join('');
});

//go through each batch to see how many question were answered with yes
for (let batch of batches){
    let yesCount = count(batch);
    idArray.push(yesCount);
}
//add the number of questions groups answered yes to
let tempOne = 0;
for (i = 0; i < idArray.length; i++){
    tempOne = tempOne + idArray[i];
}
console.log(tempOne);

//part 2
//for each batch see how many questions every person in the batch agreed and answered yes to
function countEveryone(array, people) {
    let temp = '';
    let counter = 0;
    let yesCount = 0;

    for (let i = 0; i < array.length; i++) {
        //if previous array value is different
        if (array[i] !== temp) {
            //if the previous valued appeared the same # of times of people who 
            //responded then increase yes counter
            if (counter === people) {
                yesCount++;
            }
            //since current array value is different that previous value reset counter
            //and update temp value
            temp = array[i];
            counter = 1;
        }
        //if the value is the same as the previous increase counter value
        else {
            counter++;
        }
    }
    //for the last array value
    if (counter === people) {
        yesCount++;
    }
    return yesCount;
}

let sameAnswer = 0;

for (let i = 0; i < batches.length; i++) {
    //see how many people are in each batch
    let people = questions[i].split(/\r?\n/).length;
    //find out how many same questions everyone in the batch answered yes to
    let yesCount = countEveryone(batches[i], people);

    sameAnswer += yesCount;
}

console.log(sameAnswer);