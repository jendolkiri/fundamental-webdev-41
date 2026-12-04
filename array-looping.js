const fruits = ['Anggur', 'Jeruk', 'Nanas'];
for (let i=0; i<fruits.length; i++) {
    console. log(i);
    console.log(fruits[i]); // fruits[0] -> fruits[1] -> fruits[2]
}

// for ... of
const drinks = ['Es Teh', 'Air Mineral', 'Es Teller'];
for (let item of drinks){
    console.log(item);
}

//.forEach
const numbers = [100, 50, 10];
numbers.forEach((item, idx) => {
    console.log(item);
    console.log(idx);
});

//.map
const newNumbers = numbers.map((item, index) =>{
    return item * 2;
});
console.log (newNumbers);

//.filter
const alphabets = ['a', 'b', 'c', 'd', 'e'];
const filterAlphabets = alphabets.filter((item, index) =>{
    if( item === 'a' ) return item;
});
console.log(filterAlphabets);