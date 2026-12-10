// Tuliskan kode untuk mencari luas persegi panjang. 
// ○ Contoh: panjang = 5, lebar = 3 ○ Output: 15

function calculateArea(length, width){
    return length * width;
}

console.log(calculateArea(5, 3));
console.log('====================');

// Tuliskan kode untuk mencari keliling persegi panjang. 
// ○ Contoh: panjang = 5, lebar = 3 ○ Output: 16

function calculateParimeter(length, width){
    return 2 * (length + width);
}

console.log(calculateParimeter(5, 3));
console.log('====================');

// Tulis kode untuk mencari diameter, keliling, dan luas lingkaran. 
// ○ Contoh: jari-jari = 5 ○ Output: diameter = 10, keliling = 31,4159, luas = 78,539

function calculateCircle(radius){
    const diameter = 2 * radius;
    const circumference = 2 * Math.PI * radius;
    const area = Math.PI * radius ** 2;

    return{
        diameter,
        circumference,
        area
    };
}

console.log(calculateCircle(5));
console.log('====================');

// Tuliskan kode untuk mencari sudut-sudut segitiga jika dua sudut diberikan. 
// ○ Contoh: a = 80, b = 65 ○ Output: 35

function calculateTriangleAngle(a, b){
    const c = 180 - (a + b);

    return c;
}

console.log(calculateTriangleAngle(80, 65));
console.log('====================');

// Tulis kode untuk mengkonversi hari menjadi tahun, bulan, dan hari 
// (Catatan: 1 tahun : 365 hari, 1 bulan : 30 hari). 
// ○ Contoh: 400 hari → 1 tahun, 1 bulan, 5 hari 
// ○ Contoh: 366 hari → 1 tahun, 0 bulan, 1 hari

function convertDays(days){
    const year = Math.floor(days / 365); //mendapatkan output tahun
    const remainingDays = days % 365; // mendapatkan output sisa hari
    const month = Math.floor(remainingDays / 30); // mendapatkan output bulan
    const finalDays = remainingDays % 30; // mendapatkan output sisa hari

    return`${year} Tahun, ${month} Bulan, ${finalDays} Hari`;
}

console.log(convertDays(400));
console.log(convertDays(366));
console.log('====================');

// Tulis kode untuk mendapatkan selisih antara tanggal dalam hari. 
// ○ Contoh: tanggal1 = 2022-01-20, tanggal2 = 2022-01-22 ○ Output: 2

function dateDifference(date1, date2){
    const firstDate = new Date(date1);
    const secondDate = new Date(date2);
    const difference = Math.abs(secondDate.getTime() - firstDate.getTime());

    const days = difference / (1000 * 60 * 60 * 24);
    return days;
}

console.log(`${dateDifference('1993-08-29', '2026-12-09')} Hari`);
console.log('====================');

// Tulis kode untuk memeriksa apakah angka tersebut ganjil atau genap 
// ○ Contoh: 25 → angka ganjil, 2 → angka genap

function checkOddEven(number){
    if (number % 2 === 0){
        return 'Angka Genap';
    }else{
        return 'Angka Ganjil';
    }
}

console.log(checkOddEven(89));
console.log(checkOddEven(100));
console.log('====================');

// Tuliskan kode untuk memeriksa apakah suatu angka adalah bilangan prima atau bukan. 
// ○ Contoh: 7 → 7 adalah bilangan prima ○ Contoh: 6 → 6 bukan bilangan prima

function checkPrime(number){
    if (number <= 1){
        return `${number} bukan bilangan prima`;
    }

    for (let i = 2; i < number; i++){
        if (number % i === 0){
            return `${number} bukan bilangan prima`;
        }
    }

    return `${number} adalah bilangan prima`;   
}

console.log(checkPrime(7));
console.log(checkPrime(6));
console.log(checkPrime(2));
console.log('====================');

// Tuliskan kode untuk mencari jumlah angka 1 sampai N 
// ○ Contoh: 5 → 1 + 2 + 3 + 4 + 5 = 15 ○ Contoh: 3 → 1 + 2 + 3 = 6

function sumNumbers(N){
    let total = 0;

    for (let i = 1; i <= N; i++){
        total += i;
    }

    return total;
}

console.log(sumNumbers(5));
console.log(sumNumbers(10));
console.log('====================');

// Tuliskan kode untuk mencari faktorial suatu bilangan 
// ○ Contoh: 4! → 4 x 3 x 2 x 1 = 24 ○ Contoh: 6! → 6 x 5 x 4 x 3 x 2 x 1 = 720

function Factorial(N){
    let total = 1;

    for (let i = 1; i <= N; i++){
        total *= i;
    }

    return total;
}

console.log(Factorial(4));
console.log(Factorial(5));
console.log('====================');

// Tulis kode untuk mencetak N bilangan Fibonacci pertama ○ Contoh: 15 → 610

function fibonacci(N){
    let first = 1;
    let second = 1;
    let result = [];

    for (let i = 0; i < N; i++){
        result.push(first);

        let next = first + second;
        first = second;
        second = next;
    }

        return result;
}

console.log(fibonacci(15));
console.log('====================');

// Buatlah sebuah fungsi yang dapat membuat pola segitiga sesuai dengan tinggi yang kita berikan 
// seperti berikut: 01 02 03 04 05 06 07 08 09 10 ● Parameter: tinggi → tinggi segitiga

function createTriangle(tinggi){
    let number = 1;

    for (let i = 1; i <= tinggi; i++){
        let row = '';

        for (let j = 1; j <= i; j++){
            row += String(number).padStart(2, '0') + ' ';
            number++;
        }

        console.log(row);
    }
}

createTriangle(4);
console.log('====================');

// Buatlah sebuah fungsi yang dapat melakukan perulangan sebanyak jumlah yang ditentukan 
// berdasarkan input yang diberikan, dan akan mengganti kelipatan 3 dengan "Fizz", 
// kelipatan 5 dengan "Buzz", dan kelipatan 3 dan 5 dengan "FizzBuzz". 
// ● Parameter: n → total perulangan ○ Contoh: n = 6 → 1, 2, Fizz, 4, Buzz, Fizz 
// ○ Contoh: n = 15 → 1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 12, 13, 14, FizzBuzz


function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

fizzBuzz(15);
console.log('====================');


// Buat fungsi untuk menghitung Indeks Massa Tubuh (BMI) ● Rumus: BMI = berat (kg) / (tinggi (meter))² 
// ● Parameter: berat & tinggi ● Nilai kembalian: ○ < 18,5 kembalikan “kurang berat badan” 
// ○ 18,5 - 24,9 kembalikan “ideal” ○ 25,0 - 29,9 kembalikan “kelebihan berat badan” 
// ○ 30,0 - 39,9 kembalikan “sangat kelebihan berat badan” ○ > 39,9 kembalikan “obesitas”


function calculateBMI(berat, tinggi) {
  const bmi = berat / (tinggi * tinggi);

  if (bmi < 18.5) {
    return "kurang berat badan";
  } else if (bmi < 25) {
    return "ideal";
  } else if (bmi < 30) {
    return "kelebihan berat badan";
  } else if (bmi <= 39.9) {
    return "sangat kelebihan berat badan";
  } else {
    return "obesitas";
  }
}

console.log(calculateBMI(51, 1.70));
console.log('====================');

// Tuliskan sebuah fungsi untuk menghapus semua angka ganjil dalam sebuah array dan mengembalikan 
// array baru yang hanya berisi angka genap. ○ Contoh: [1,2,3,4,5,6,7,8,9,10] → [2,4,6,8,10]


function filterEvenNumbers(numbers) {
  const evenNumbers = numbers.filter((number) => {
    return number % 2 === 0;
  });

  return evenNumbers;
}

console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
console.log('====================');
