const fs = require('fs');

//read input from text files for day 4
const input = fs.readFileSync('./text files/day04-input.txt', 'utf8');
//separate each passport
const passports = input.trim().split(/\r?\n\s*\r?\n/);

//All required fields in order to be marked as valid
//As problem stated 'cid' is not required
const requiredFields = ['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid'];

let validPassports = 0;
let partTwo = 0;
//validate each field with the given rules using switch case on the data object
function validateField(key, value) {
    switch (key) {
        //make sure is exactly 4 digits and in required range
        case 'byr':
            return /^\d{4}$/.test(value) && value >= 1920 && value <= 2002;

        case 'iyr':
            return /^\d{4}$/.test(value) && value >= 2010 && value <= 2020;

        case 'eyr':
            return /^\d{4}$/.test(value) && value >= 2020 && value <= 2030;
        //use two ifs since cm and in are both allowed and check respective ranges
        case 'hgt': {
            const height = parseInt(value);
            if (value.endsWith('cm')) {
                return height >= 150 && height <= 193;
            }
            if (value.endsWith('in')) {
                return height >= 59 && height <= 76;
            }
            return false;
        }
        //checks there are 6 characters with number range 0-9 and letter range a-f
        case 'hcl':
            return /^#[0-9a-f]{6}$/.test(value);
        //check that eye color is one of the following allowed values
        case 'ecl':
            return ['amb', 'blu', 'brn', 'gry', 'grn', 'hzl', 'oth'].includes(value);
        //check if passport id is 9 digits
        case 'pid':
            return /^\d{9}$/.test(value);

        default:
            return false;
    }
}

//go through each passport and see if they have all required fields
for (let passport of passports) {
    //separate all contents in passports
    const fields = passport.split(/\s+/);
   
    const passportData = {};

    //separate the field name and the value
    //store each value into the data object
    for (let field of fields) {
        const [key, value] = field.split(':');
        passportData[key] = value;
    }

    //part 1 answer
    //must have all required fields
    if (requiredFields.every(field =>passportData[field])) {
        validPassports++;
    }
    //part 2 answer
    //must have all required fields and valid data
    if (requiredFields.every(field => passportData[field] !== undefined && validateField(field, passportData[field]))) {
        partTwo++;
    }
}

console.log(validPassports);
console.log(partTwo);