const fs = require('fs');

//read input from text files for day 5
const input = fs.readFileSync('./text files/day05-input.txt', 'utf8');
//separate each line
const seats = input.trim().split(/\r?\n/);

let i = 0;

function numberCalc(array, max, j, z, fl, br){
    min = 0;

    //find the row and col values based on passed values
    for(i=j; i<z; i++){
        let half = Math.floor((max - min + 1) / 2);
        //use fl to compare with 'F' and 'L' for lower half
        if (array[i] === fl) {
            max = min + half - 1;
        }
        //use br to compare with 'B' and 'R' for upper half
        else if (array[i] === br) {
            min = min + half;
        }
    }
    return min
}

let idArray = [];

//go through each seat input
for (let line of seats) {
    const findSeat = line.split('');
    //find the row #
    row = numberCalc(findSeat, max = 127, i=0, z=7, 'F', 'B');
    //find the seat #
    col = numberCalc(findSeat, max = 7, i=7, z=findSeat.length, 'L', 'R');
    //calculate the seat ID and add it to an array containing all seat IDs
    let ID = row * 8 + col;
    idArray.push(ID);
}

//go through all seat IDs in order to find the highest ID
let highestId = 0;
for(i = 0; i < idArray.length-1; i++) {
    if (idArray[i] > highestId){
         highestId = idArray[i];
    }
}

console.log(highestId);

//part 2
//sort the array
//.sort goes through array multiple times to verify sort
idArray.sort((a, b) => a - b);

for (let i = 0; i < idArray.length - 1; i++) {
    //see which ID in the array has a difference of 2
    if (idArray[i + 1] - idArray[i] === 2) {
        console.log(idArray[i] + 1);
    }
}