const fs = require('fs');

//read input from text files for day 7
const input = fs.readFileSync('./text files/day07-input.txt', 'utf8');
//separate each rule (line)
const rules = input.trim().split(/\r?\n/);

const bags = {};
const bagContents = {};

//go through each rule
for (const rule of rules) {
    //separate the name of the outer bag and the type of bags that can fit within the outer bag
    const [outer, contents] = rule.split(' bags contain ');

    bags[outer] = [];
    bagContents[outer] = [];

    //if no other bags can be within the outer bag go to next rule
    if (contents.includes('no other bags')) {
        continue;
    }

    //see which bags and how many of them fit in the current outer bag 
    const matches = contents.matchAll(/(\d+) ([a-z]+ [a-z]+) bags?/g);

    //add the bags to the outer bags array
    //match[2] is the content bags color
    for (const match of matches) {
        bags[outer].push(match[2]);

        //add the # of bags that can fit inside current outer bag
        bagContents[outer].push({
            quantity: Number(match[1]),
            color: match[2]
        });
    }
}

//find all bags that can hold a shiny gold one
const found = new Set();
const queue = ['shiny gold'];

while (queue.length > 0) {
    //to go through different outer bag colors with place in array
    const current = queue.shift();

    //goes through outer bag colors
    for (const outer in bags) {
        //sees if the current bag color can go into the current outer bag
        //also sees if the outer bag color is already in the set
        if (bags[outer].includes(current) && !found.has(outer)) {
            //adds outer bags that can contain desired color bags to set
            found.add(outer);
            //adds the outer bag to the queue so we can search for other bags
            //that can hold bags of this color
            queue.push(outer);
        }
    }
}

console.log(found.size);

//Part 2

function countBags(color) {
    let total = 0;

    //go through each bag that can be inside a shiny gold bag
    for (const bag of bagContents[color]) {
        //find the totatl # of bags inside the shiny gold bag and the bags inside those and so on
        //uses countBags(bag.color) for recursion to find the # of bags within another bag
        total += bag.quantity * (1 + countBags(bag.color));
    }
    return total;
}

// find the total number of bags inside one shiny gold bag
console.log(countBags('shiny gold'));