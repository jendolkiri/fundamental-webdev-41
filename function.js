// FUNCTION : wadah menampung code

// Function Declaration
function greeting(){
    console.log('Hello, World');
}

// Function Expression
const welcome = function(){
    console.log('Welcome');
};

// Function Arrow
const printOut = () => {
    console.log('Hello!!!');
};

greeting();
welcome();
printOut();

// Function with Params atau Parameter
function Greeting(name, program) {
    console.log(`Hello, ${name}! Program: ${program}`);
}

Greeting('Hifni', 'JCWD');
Greeting('Darrel', 'JCWD');
Greeting('Ihwan', 'JCWD');

const printUser = (username, email) =>{
    console.log(`Hello ${username}. Email: ${email}`);
}

printUser('Ridho', 'jendolkiri@gmail,com');

// Function Scope (Function with Return)
function printData(){
    const fullName = 'Defryan';
    const address = 'BSD';

    return [fullName, address];
}

const newFullName = printData();
console.log(newFullName[0]);
console.log(newFullName[1]);

// Destructuring Array
const [x, y] = printData();
console.log(x);
console.log(y);

