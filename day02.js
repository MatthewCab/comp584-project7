const fs = require('fs');

//read input from text files for day 2
const input = fs.readFileSync('./text files/day02-input.txt', 'utf8');
//separate each line
const passwords = input.trim().split('\n');

let partOneValidPasswords = 0;

//go through each line
for (let line of passwords) {
    //split each line into 2 parts. Part 1 the policy and letter
    //Part 2 the actual password written
    const [policy, password] = line.split(':');

    //Separate the letter policy from the actual letter
    const [limits, letter] = policy.split(' ');
    //Find the minimum and maximum values of a letter for the given policy
    const [minimum, maximum] = limits.split('-').map(Number);
    //count the number of times the letter appears in the given password
    const count = password.trim().split(letter).length - 1;
    //verify if the password is valid with the given policy, if so increase count
    //for # of valid passwords
    if (count >= minimum && count <= maximum) {
        partOneValidPasswords++;
    }
}
//Print count of # of valid passwords
console.log(partOneValidPasswords);

let partTwoValidPasswords = 0;

//go through each line
for (let line of passwords) {
    //split each line into 2 parts. Part 1 the policy and letter
    //Part 2 the actual password written
    const [policy, password] = line.split(':');

    //Separate the letter policy from the actual letter
    const [positions, letter] = policy.split(' ');
    //Find the required first and second position values of a letter for the given policy
    const [positionOne, positionTwo] = positions.split('-').map(Number);
    //remove any blank spaces from the start or end of password
    const realPassword = password.trim();
    //See if the letter is in one of the required positions
    //Must be in exaclty one of the positions NOT both
    //verify if the password is valid with the given policy, if so increase count
    //for # of valid passwords
    const pOne = realPassword[positionOne - 1] === letter;
    const pTwo = realPassword[positionTwo - 1] === letter;
    if(pOne !== pTwo){
        partTwoValidPasswords++;
    }
}
//Print count of # of valid passwords
console.log(partTwoValidPasswords);