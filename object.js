// OBJECT
const user = {
    username: 'defryan',
    email: 'defryan@gmail.com',
    password: 'abc12345'
};

const profile = new Object();
profile.fullName = 'M. Defryan';
profile.Address = 'Bogor';
profile.hobby = 'Ngoding';

console.log(user);
console.log(profile);

const student = {
    greeting(){
        console.log('Hello Student');
    }
};
student.greeting();

const userProfile = {
    firstName: 'Muhammad',
    lastName: 'Defryan',
    password: 'abc12345',
    'full-address' : '...'
};
console.log(userProfile.firstName)
console.log(userProfile.lastName)
console.log(userProfile['password']);
console.log(userProfile['full-address']);

//MUTABLE VS IMMUTABLE
//IMMUTABLE
let fullName = 'M Defryan';
fullName[0] = 'S' // Tidak merubah fullName
fullName = 'S Derfyan'; // harus di re-create seperti ini
console.log(fullName);

//MUTABLE
const fruits = ['Anggur'];
fruits.push('Nanas');
console.log(fruits);

const vegetables = ['Brokoli', 'Sawi'];
const newVegetables = vegetables;
newVegetables.push('Kangkung');
console.log(newVegetables);
console.log(vegetables);

//Spread Operator (untuk menghindari reference data/type)

{
    const vegetables = ['Brokoli', 'Sawi'];
const newVegetables = vegetables;
newVegetables.push('Wortel');
console.log(newVegetables);
console.log(vegetables);

const user = {
    username: 'defryan'
};
const newUser = {...user};
newUser.password = 'abc12345';
console.log(user);
console.log(newUser);
}

// Destructuring Assigment
const foods = ['Ayam Goreng', 'Nasi Uduk', 'Nasi Padang'];
const [food1, food2, food3] = foods;
console.log(food1);
console.log(food2);
console.log(food3);

{
    const studentPwd = {
        fullName: 'Immanuel',
        address: 'Bintaro',
        age: 25,

    };

    const {age, address, fullName} = studentPwd;
    console.log(fullName);
    console.log(address);
    console.log(age);
}