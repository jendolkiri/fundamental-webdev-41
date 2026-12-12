// VARIABLE
let fullName: string = 'Defryan';
let isGraduated: boolean = true;
const score: number = 100;
let str: string | number = '';
str = 1000;

// FUNCTION
function Greeting(user: string, address: string){
    console.log(user, address);
}

function Hello(): number[]{
    return [100, 1000, 10000];
}

// INTERFACE
interface User {
    name: string;
    address: string;
    isMain: boolean;
    username?: string; // tanda sama dgn menandakan opsional
    age: number
};

const user: User = {
    name: '',
    address: '',
    isMain: false,
    age: 0
};

user.username = '';

//TYPE
type Student = {
    fullName: string;
    isGraduated: boolean;
}

const student: Student = {
    fullName: '',
    isGraduated: false,
}