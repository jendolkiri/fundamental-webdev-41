// Tulis kode untuk memeriksa apakah suatu angka ganjil atau genap
// Contoh: 25 → angka ganjil, 2 → angka genap
const angka = 15;
const hasil = angka % 2;
if (hasil == 0) {
  console.log("Genap");
} else {
  console.log("Ganjil");
}

//Tuliskan kode untuk memeriksa apakah suatu angka adalah bilangan prima atau bukan.
// ○ Contoh: 7 → 7 adalah bilangan prima ○ Contoh: 6 → 6 bukan bilangan prima
let bilangan = 3;
let result;
if (bilangan <= 1) {
  return;
}
if (bilangan === 2) {
  result = `${bilangan} is prime number`;
}
if (bilangan % 2 === 0) {
  result = `${bilangan} is not prime number`;
  
}else{
    result = `${bilangan} is prime number`;
}
console.log(result);