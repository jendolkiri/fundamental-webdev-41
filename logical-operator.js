// LOGICAL OPERATOR
/*
    AND (&&)
        - APABILA SALAH 1 KONDISI BERNILAI FALSE, MAKA HASIL AKHIR AKAN FALSE
        - APABILA INGIN OUTPUT AKHIR BERNILAI TRUE, MAKA SEMUA KONDISI HARUS BERNILAI TRUE
    
        OR (||)
        - APABILA SALAH 1 KONDISI BERNILAI TRUE, MAKA HASIL AKHIR AKAN TRUE
        - APABILA INGIN OUTPUT AKHIR BERNILAI FALSE, MAKA SEMUA KONDISI HARUS BERNILAI FALSE
    
        NOT (!)
        - NAGASI/KEBALIKAN
*/

//AND(&&)
console.log(10 === 10 && 1 === '1'); // true AND false maka outputnya false
console.log(String(123) == '123' && 10 === '10' && Number('1') === '1'); // true AND false AND false maka outputnya false
console.log(1 === 1 && 2 === 2 && 'abc' === 'abc'); // true AND true AND true maka outputnya true

//OR(||)
console.log('abc' == 'ABC' || 1 === 1); // false OR true outputnya true
console.log(parseInt('123abc') === Number('123abc') || 100 !== '100'); //false OR true outputnya true
console.log(NaN === NaN);
const randomStr = 'z123abc1';
console.log(parseInt(randomStr));
console.log(Number(randomStr));
console.log('abc' === 'ABC' || (1 ===1 && 10 === '10')); // false OR true -> true AND false -> false

//NOT(!)
console.log(!(1 ===1 && 2 == '2')); //!(true) outputnya false