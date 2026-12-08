// Tuliskan sebuah fungsi untuk mendapatkan nilai terendah,
// tertinggi, dan rata-rata dalam array
// (dengan dan tanpa fungsi sort).
// a. Contoh: arr = [12, 5, 23, 18, 4, 45, 32] →
// {terendah: 4, tertinggi: 45, rata-rata: 19.8xxx}

// tanpa fungsi sort dan function
const angka = [12, 5, 23, 18, 4, 45, 32];
let min = angka[0];
let max = angka[0];
let total = 0;

for (let i = 0; i < angka.length; i++) {
  if (angka[i] < min) min = angka[i];
  if (angka[i] > max) max = angka[i];
  total += angka[i];
}
const rataRata = total / angka.length;
console.log({ min, max, rataRata });

// pakai fungsi sort
function findLowestHighest(numbers) {
    let lowest = numbers[0];
    let highest = numbers[0];
    let totalNumbers = numbers[0];

    for(let i = 1; i < numbers.length; i++){
        if(numbers[i] < lowest) lowest = numbers[i];
        if(numbers[i] > highest) highest = numbers[i];
        totalNumbers += numbers[i];
    }
    return `Lowest number is ${lowest}. Highest number is ${highest}. Average number is ${totalNumbers / numbers.length}`;
}

console.log(findLowestHighest([12, 5, 23, 18, 4, 45, 32]));

// dengan fungsi sort
function findLowestHighestWithSort(numbers){
    let numbersSorted = numbers.sort((a, b) => a - b);
    let numbersReduced = numbers.reduce((prevValue, curretValue) => prevValue + curretValue, 0);
    let lowest = numbersSorted[0];
    let highest = numbersSorted[numbersSorted.length-1]
    let average = numbersReduced / numbers.length;

    return `Lowest number is ${lowest}. Highest number is ${highest}. Average number is ${average}`;
}

console.log(findLowestHighestWithSort([12, 5, 23, 18, 4, 45, 32]));

// Tulis sebuah fungsi yang menerima array kata dan 
// mengembalikan sebuah string dengan menggabungkan 
// kata-kata dalam array tersebut, dipisahkan oleh koma dan 
// kata terakhir oleh 'and'. 
// a. Contoh: arr = ["apple", "banana", "cherry", "date"] → 
// “apple,banana,cherry, and date”

function gabungKata(kataArray){
    if(kataArray.length === 0) return "";
    if(kataArray.length === 1) return kataArray[0];

    const kataTerakhir = kataArray[kataArray.length - 1];
    const kataAwal = kataArray.slice(0, -1).join(", ");
    return `${kataAwal} and ${kataTerakhir}`;
}

console.log(gabungKata(["apple", "banana", "cherry", "date"]));

//cara guru
function concateArrString(arrStr) {
    let lastStr = arrStr.pop();

    return `${arrStr.join(', ')}, and ${lastStr}`;
    }
console.log(concateArrString(['apple', 'banana', 'cherry', 'date'])
);

// tanpa method

function concateArrStringWithoutMethod(arrStr) {
    let concateStr = '';

    arrStr.forEach((val, idx) => {
        if (idx === arrStr.length -1){
            concateStr += `and ${val}`;
        }else{
            concateStr +=`${val}, `;
        }
    })
}


// Tuliskan sebuah fungsi dari array angka yang diberikan 
// dan kembalikan angka terkecil kedua. 
// a. Contoh: numbers = [5, 3, 1, 7, 2, 6] → 2

const num = [5, 3, 1, 7, 2, 6];
let angkakecil1 = angka[0];
let angkakecil2 = angka[0];

for(let i=0; i<num.length; i++){
    if(num[i] < angkakecil1){
        angkakecil2 = angkakecil1;
        angkakecil1 = num[i];
    }else if(num[i] < angkakecil2 && num[i] !== angkakecil1){
        angkakecil2 = num[i];
    }
}
console.log(angkakecil2);

// Tuliskan sebuah fungsi untuk menghitung setiap elemen 
// pada posisi yang sama dari dua array bilangan bulat. 
// Asumsikan kedua array tersebut memiliki panjang yang sama.
// a. Contoh: [1, 2, 3] + [3, 2, 1] → [4, 4, 4]

function jumlahArray(arr1, arr2){
    return arr1. map((angka, indeks) => angka + arr2[indeks]);
}
const hasil = jumlahArray([1,2,3], [3,2,1]);
console.log(hasil);

// cara kedua

function SumTwoArray(arr1, arr2) {
    const sumArray = [];

    for(let i = 0; i < arr1.length; i++) {
        sumArray.push(arr1[i] + arr2[i]);
    }

    return  sumArray;
}

console.log(SumTwoArray([1,2,3], [100,200,300]));

// Tuliskan sebuah fungsi yang menambahkan elemen ke akhir 
// array. Namun, elemen tersebut hanya boleh ditambahkan 
// jika belum ada di dalam array. 
// a. Contoh: arr = [1, 2, 3, 4], newElement = 4 → [1, 2, 3, 4] 
// b. Contoh: arr = [1, 2, 3, 4], newElement = 7 → [1, 2, 3, 4, 7]

// cara guru
function AddItemArray(arrNumbers, newItem) {
    if (arrNumbers.includes(newItem) === false) arrNumbers.push(newItem);

    return arrNumbers;
};

console.log(AddItemArray([1, 2, 3, 4], 100));


// Tuliskan sebuah fungsi dari array yang diberikan dengan 
// tipe data campuran dan kembalikan jumlah dari semua angka tersebut. 
// a. Contoh: mixedArray = ["3", 1, "string", null, false, undefined, 2] → 3

function sumNumbers(arr){
    let total = 0;

    for (const item of arr){
        if (typeof item === 'number') {
            total += item;
        }
    }

    return total;
}

console.log(sumNumbers(['3', 1, 'string', null, 10, false, undefined, 2]));

// sum item of number 

function SumItemOfNumber(mixArray){
    let totalNumber = 0;

    mixArray.forEach((value) => {
        if (typeof value === 'number') totalNumber += value;
    })

    return totalNumber;
}
console.log(SumItemOfNumber(['3', 1, 'string', false, undefined, null]));


// Tuliskan sebuah fungsi untuk memasukkan beberapa bilangan 
// bulat yang diberikan (bukan array) ke dalam sebuah array 
// dengan ukuran input maksimum. Array tersebut hanya dapat 
// memiliki ukuran maksimum dari input yang diberikan. 
// (jika ukuran maksimum input yang diberikan adalah 5, 
// maka array hanya dapat berisi 5 elemen). 
// a. Contoh: ■ maxSize = 5, bilangan bulat yang diberikan 
// adalah 5, 10, 24, 3, 6, 7, 8 Fungsi akan mengembalikan 
// [5, 10, 24, 3, 6]







//Tuliskan sebuah fungsi untuk menemukan nilai duplikat 
//dalam sebuah array 
// a. Contoh: arr = [1, 2, 2, 2, 3, 3, 4, 5, 5] → [2, 3, 5]

//find duplicate items
function findDuplicateItems(arrNumbers) {
    const duplicateNumbers = [];

    arrNumbers.forEach((value) => {
        if (
            arrNumbers.indexOf(value) !== arrNumbers.lastIndexOf(value) &&
            duplicateNumbers.includes(value) === false
        )
        duplicateNumbers.push(value);
    });

    return duplicateNumbers;
}

console.log(findDuplicateItems([1, 2, 2, 2, 3, 3, 4, 5, 5, 5]));