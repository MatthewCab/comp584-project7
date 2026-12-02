const fs = require('fs');

//read input from text files for day 8
const input = fs.readFileSync('./text files/day08-input.txt', 'utf8');
//separate each instruction line
const lines = input.trim().split(/\r?\n/);

let accumulator = 0;
let i = 0;
const visited = new Set();

//go through all instruction in order based on operation and argument
//use i to keep going through instructions and use !visited to end any
//possible infinity loop by checking if an index has already been visited
while(i <lines.length && !visited.has(i)) {
    //to prevent an infinite loop and second iteration
    //add index value to visited set
    visited.add(i);

    //separate the operation and the argument
    const [operation, argument] = lines[i].split(' ');
    //separate the argument sign '+' or '-' and the number value of the argument
    const sign = argument[0];
    const number = Number(argument.slice(1));

    //see which operation is currently being ran
    //if current operation is accumulator increase or decrease accumulator value
    if(operation === 'acc'){
        if(sign === '+'){
            accumulator = accumulator + number;
        }
        if(sign === '-'){
            accumulator = accumulator - number;
        }
        i++;
    }
    //if current operation is jumps, move to next operation line based on current jump argument
    else if(operation === 'jmp'){
        if(sign === '+'){
            i = i + number;
        }
        if(sign === '-'){
            i = i - number;
        }
    }
    //if no operation then do nothing and just increase i for the while loop and to run the next 
    //instruction line
    else if(operation === 'nop'){
        i++;
    }
}

console.log(accumulator);


// ---------------- PART TWO ----------------

//try changing jump and no operation instruction lines to find a success full iteration
for(let j = 0; j < lines.length; j++){

    //separate the operation and argument
    const [operation, argument] = lines[j].split(' ');

    //skip acc instructions
    if(operation === 'acc'){
        continue;
    }
    //change jmp to nop or nop to jmp for testing
    if(operation === 'jmp'){
        lines[j] = `nop ${argument}`;
    }
    else if(operation === 'nop'){
        lines[j] = `jmp ${argument}`;
    }

    //reset variables for the new attempt
    let accumulator2 = 0;
    let i2 = 0;
    const visited2 = new Set();

    //execute the modified instructions
    while(i2 >= 0 && i2 < lines.length && !visited2.has(i2)){

        //add index to visited set
        visited2.add(i2);

        //separate operation and argument
        const [operationTesting, argumentTesting] = lines[i2].split(' ');
        const sign = argumentTesting[0];
        const number = Number(argumentTesting.slice(1));

        //check current operation
        if(operationTesting === 'acc'){
            if(sign === '+'){
                accumulator2 = accumulator2 + number;
            }
            if(sign === '-'){
                accumulator2 = accumulator2 - number;
            }
            i2++;
        }
        else if(operationTesting === 'jmp'){
            if(sign === '+'){
                i2 = i2 + number;
            }
            if(sign === '-'){
                i2 = i2 - number;
            }
        }
        else if(operationTesting === 'nop'){
            i2++;
        }
    }

    //check to see if instructions operated correctly and went to the very end
    //of the instruction list. if it did print new accumulator value and break loop
    if(i2 === lines.length){
        console.log(accumulator2);
        break;
    }

    //restore original instruction values if instruction loop wasnt successful
    lines[j] = `${operation} ${argument}`;
}
