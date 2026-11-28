const fs = require('fs');

//read input from text files for day 1
const input = fs.readFileSync('./text files/day01-input.txt', 'utf8');

//place all values into an array
const values = input.trim().split(/\r?\n/).map(Number);

//find two numbers that add up to 2020
//2 for loops to find sums and use j=i+1 to avoid repeat processing
for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
        // if the numbers add up to 2020, display them and find the product
        if (values[i] + values[j] === 2020) {

            console.log("First number:", values[i]);
            console.log("Second number:", values[j]);

            //get product
            console.log("Product:", values[i] * values[j]);
            break;
        }
    }
}//end starting for loop

//find three numbers that add up to 2020
//3 for loops to find sums and use j=i+1 and z=i+2 to avoid repeat processing and cycle through 3 values at a time
for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
        for (let z = i + 2; z < values.length; z++) {
            // if the numbers add up to 2020, display them and find the product
            if (values[i] + values[j] + values[z] === 2020) {

                console.log("First number:", values[i]);
                console.log("Second number:", values[j]);
                console.log("Third number:", values[z]);

                //get product
                console.log("Product:", values[i] * values[j] * values[z]);
                return;
            }
        }
    }
}//end starting for loop

