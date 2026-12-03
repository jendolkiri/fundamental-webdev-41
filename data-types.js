// PRIMITIVE DATA TYPES
//- String
//- Number
//- Boolean
//- Undefined & Null

//String : tipe data yang nilainya diapit dengan '...' / "..." / `...`
let campusName = `Purwadhika BSD`;
console.log(typeof campusName);
let randomString = '12345';
console.log(typeof randomString);

//Number
let Score = 100;
let discount = 10.5;
console.log(typeof Score);
console.log(typeof discount);

//Boolean : tipe data yang berisikan 2 nilai, yaitu true/false
const isGraduated = true;
const isPassed = false;

//Undefined & Null
let startNumber;
let endNumber = null;

console.log(startNumber)
startNumber = 1000;
console.log(endNumber);



// String Literals
let fullName = 'Aboy';
let address = 'BSD';
let age = 30;

//Halo nama saya adalah fullName. Rumah saya ada di address, dam umur saya yaitu age.
//cara pertama
console.log('Hallo nama saya adalah ' + fullName + '. Rumah saya ada di ' + address + ', dan umur saya yaitu ' + age);

//cara kedua
console.log(`Halo nama saya adalah ${fullName}. Rumah saya ada di ${address}, dan umur saya yaitu ${age}`);