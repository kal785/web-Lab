//Section 1: Basics (Variables, Scope, Statements, Operators)
//excersise 1
var favoriteNumberVar = 7;
let favoriteNumberLet = 14;
const favoriteNumberConst = 21;
console.log("Initial values:");
console.log("var:", favoriteNumberVar);
console.log("let:", favoriteNumberLet);
console.log("const:", favoriteNumberConst);
favoriteNumberVar = 8;     
favoriteNumberLet = 15;     
console.log("\nAfter reassignment:");
console.log("var:", favoriteNumberVar);
console.log("let:", favoriteNumberLet);
console.log("const:", favoriteNumberConst); 
var favoriteNumberVar = 10;
console.log("\nAfter redeclaring var:", favoriteNumberVar);


//excersise 2
function scopeDemo() {
    var functionVar = "I'm a var in function";
    let functionLet = "I'm a let in function";

    console.log("Inside function, before if block:");
    console.log("functionVar:", functionVar);
    console.log("functionLet:", functionLet);

    if (true) {
        let functionLet = "I'm a let inside if block";
        var varInIf = "I'm a var inside if block";

        console.log("\nInside if block:");
        console.log("functionVar:", functionVar); 
        console.log("functionLet (inner):", functionLet);
        console.log("varInIf:", varInIf); 
    }

    console.log("\nInside function, after if block:");
    console.log("functionVar:", functionVar); 
    console.log("functionLet:", functionLet); 
    console.log("varInIf:", varInIf); 
}

scopeDemo();
console.log("\nOutside function:");
console.log("functionVar:", typeof functionVar); 
console.log("functionLet:", typeof functionLet);
console.log("varInIf:", typeof varInIf); 


//excersise 3
for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) {
        console.log("Even number, multiplied by 2:", i * 2);
    } else {
        console.log("Odd number:", i);
    }
}



//Section 2: Functions and Objects
//excersise 4
function squareDeclaration(num) {
    return num * num;
}

const squareExpression = function(num) {
    return num * num;
}

const squareArrow = (num) => num * num;

const input = 5;

console.log("Function Declaration:", squareDeclaration(input)); 
console.log("Function Expression:", squareExpression(input));   
console.log("Arrow Function:", squareArrow(input)); 

(function() {
    console.log("This message is logged immediately by an IIFE!");
})();


//excersise 5
function createGreeting(name, greeting = "Hello") {
    return `${greeting}, ${name}!`;
}

console.log(createGreeting("Alice")); 
console.log(createGreeting("Bob", "Hi")); 


//excersise 6
const user = {
    name: "kk",
    sayHi: function() {
        console.log(`Hi, my name is ${this.name}`);
    }
};

user.sayHi(); 

const greet = user.sayHi;
greet(); 

const userArrow = {
    name: "Bob",
    sayHi: () => {
        console.log(`Hi, my name is ${this.name}`);
    }
};

userArrow.sayHi(); 
const greetArrow = userArrow.sayHi;
greetArrow(); 


//excersise 7
function createStudent(name, grades) {
    return {
        name: name,
        grades: grades,
        getAverage: function() {
            const sum = this.grades.reduce((total, grade) => total + grade, 0);
            return sum / this.grades.length;
        }
    };
}

const student1 = createStudent("Alice", [80, 90, 85, 95]);

console.log("Student Object:", student1);

console.log("Average Grade:", student1.getAverage());


//excersise 8
function processInput(input, callback) {
    return {
        original: input,
        result: callback(input)
    };
}

const stringInput = "hello";
const stringResult = processInput(stringInput, str => str.toUpperCase());
console.log("String Test:", stringResult);

const arrayInput = [1, 2, 3, 4];
const arrayResult = processInput(arrayInput, arr => arr.map(x => x * 2));
console.log("Array Test:", arrayResult);


//excersise 9
function createListItem(text) {
    return `<li>${text}</li>`;
}

function createList(items) {
    const listItems = items.map(createListItem);
    return `<ul>\n${listItems.join("\n")}\n</ul>`;
}

const fruits = ["Apple", "Banana", "Cherry"];

const ulString = createList(fruits);
console.log(ulString);


//excersise 10
function makeCounter() {
    let count = 0; 
    return function() {
        count++;
        return count;
    };
}

const counter = makeCounter();
console.log("Closure Counter:");
console.log(counter()); 
console.log(counter()); 
console.log(counter()); 

function multiplyBy(factor) {
    return function(num) {
        return num * factor;
    };
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log("\nHigher-Order Function multiplyBy:");
console.log("Double 5:", double(5)); 
console.log("Triple 5:", triple(5)); 

function sumToN(n) {
    if (n <= 0) return 0; 
    return n + sumToN(n - 1); 
}

console.log("\nRecursive Function sumToN:");
console.log("Sum from 1 to 5:", sumToN(5)); 
console.log("Sum from 1 to 10:", sumToN(10)); 









