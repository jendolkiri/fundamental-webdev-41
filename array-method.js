// ARRAY METHODS

//.push : menambahkan item baru di index terakhir array
const number = [1, 2, 3, 4, 5];
number.push(1000);
console.log(number);

//.unshift : menambahkan item baru di index paling awal array
number.unshift(0);
console.log(number);

//.shift : menghapus item di index paling awal
const randomArr = ['Banten', true, 1000];
randomArr.shift();
console.log(randomArr);

//.pop: menghapus item di index paling akhir
randomArr.pop();
console.log(randomArr);

//.splice : menambahkan, merubah, menghapus item diarray
// Syntax .splice(startIndex, totalDataToDelet, newData, newData, newDAta,...)
const fruits = ['Nanas', 'Anggur', 'Jeruk'];
fruits.splice(0, 2);
console.log(fruits);

const cars = ['Toyota', 'Daihatsu', 'Honda'];
cars.splice(1, 1, 'Wuling', 'Jaecoo');
console.log(cars);

const vegetables = ['Kol', 'Brokoli', 'Wortel'];
vegetables.splice(2, 0, 'Sawi');
console.log(vegetables);

//.concat : menggabungkan 2 array
const num1 = [1, 2, 3];
const num2 = [111, 222, 333];
const result = num1.concat(num2);
console.log(result);

//.slice 
const programInPurwadhika = ['JCWD', 'JCDM', 'JCBDA', 'JCAI'];
console.log(programInPurwadhika.slice(0, 3)); // slice dari 0-2

//.include : mengecek suatu data di dalam array
const students = ['Maharani', 'Adrian', 'Daffa'];
console.log(students.includes('Daffa'));