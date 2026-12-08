// Tulis kode untuk memeriksa apakah suatu angka ganjil atau genap
// Contoh: 25 → angka ganjil, 2 → angka genap
const angka = 14;
const hasil = angka % 2;
if (hasil === 0) {
  console.log("Genap");
} else {
  console.log("Ganjil");
}

// Tuliskan kode untuk memeriksa
// apakah suatu angka adalah bilangan prima atau bukan.
// Contoh: 7 → 7 adalah bilangan prima ○ Contoh: 6 → 6 bukan bilangan prima

// cara menggunakan function
function checkPrimeOrNot(number) {
  let isPrime = true;

  if (number <= 0) return;

  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      isPrime = false;
      break;
    }
  }
  if (isPrime === false && !isPrime === false) {
    console.log(`${number} is not prime`);
  } else {
    console.log(`${number} is prime`);
  }
}

checkPrimeOrNot(10);
checkPrimeOrNot(7);
checkPrimeOrNot(1);
checkPrimeOrNot(18);

// cara tidak menggunakan function

let bilangan = 4;
let result;
if (bilangan <= 1) {
  return;
}
if (bilangan === 2) {
  result = `${bilangan} is prime number`;
}
if (bilangan % 2 === 0) {
  result = `${bilangan} is not prime number`;
} else {
  result = `${bilangan} is prime number`;
}
console.log(result);

// Tuliskan kode untuk mencari jumlah angka 1 sampai N
// ○ Contoh: 5 → 1 + 2 + 3 + 4 + 5 = 15
// ○ Contoh: 3 → 1 + 2 + 3 = 6

//cara pertama
function checkSummaryFive(number) {
  let sum = 0;
  let temp = [];

  for (let i = 1; i <= number; i++) {
    sum += i;
    temp.push(i);
  }
  console.log("===============");
  console.log(temp.join(" + ") + " = " + sum);
  console.log("===============");

  console.log(sum);
  return number;
}

console.log(checkSummaryFive(3));

// cara kedua
function sumToN(number) {
  let total = 0; // loop1 = 1; loop2 = 3; ...
  for (let i = 1; i <= number; i++) {
    total += i;
  }

  return total;
}
console.log(sumToN(5));
console.log(sumToN(3));

// Tuliskan kode untuk mencari faktorial suatu bilangan
// ○ Contoh: 4! → 4 x 3 x 2 x 1 = 24
// ○ Contoh: 6! → 6 x 5 x 4 x 3 x 2 x 1 = 720

//cara pertama
function checkSummaryFive(number) {
  let sum = 1;
  for (let i = 1; i <= number; i++) {
    sum *= i;
  }
  console.log(sum);
  return number;
}

checkSummaryFive(6);

// cara kedua
function sumToN(number) {
  let total = 1; // loop1 = 1; loop2 = 3; ...
  for (let i = 1; i <= number; i++) {
    total *= i;
  }
  return total;
}
console.log(sumToN(4));
console.log(sumToN(6));

// Tulis kode untuk mencetak N bilangan Fibonacci pertama
// ○ Contoh: 15 → 610

function fibonacciNumbers(number) {
  let firstNum = 1;
  let secondNum = 1;

  for (let i = 3; i <= number; i++) {
    let now = firstNum + secondNum;
    firstNum = secondNum;
    secondNum = now;
  }
  return secondNum;
}

console.log(fibonacciNumbers(15));
