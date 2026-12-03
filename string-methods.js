//METHODS : CODE SIAP PAKAI, BERFUNGSI UNTUK MANIPULASI DATA

//STRING METHODS
//Slice
// .slice(startIndex, endIndex)
const description = 'lorem ipsum dolor amet';
console.log(description.slice(0, 5)); //slice index ke 0 sampai ke 4 -->'lorem'
console.log(description.slice(3, 6)); //slice index ke 3 sampai ke 6 -->'em '
console.log(description.slice(8, 4)); //outputnya kosong karena startIndex tidak boleh lebih dari endIndex
console.log(description.slice(0, 1000));

//Substring
// .substring(startIndex, endIndex)
const title = 'Belajar Pemrograman';
console.log(title.substring(0, 5)); // slice index ke 0 sampai ke 4
console.log(title.substring(5, 0)); // direverse .subtring(0, 5)
console.log(title.substring(1000, 0));

//Replace
// .replace(findText, newText)
const desc = "Belajar Pemrograman Javascript dan Javascript";
console.log(desc.replace('Javascript', 'Typescript'));

//ToUpperCase & ToLowerCase
// .toUpperCase -> Mengkonversi Menjadi huruf besar
// .toLowerCase -> Mengkonversi menjadi huruf kecil
const alphabets = 'abcDEF';
console.log(alphabets.toUpperCase());
console.log(alphabets.toLowerCase());

//indexOf & LastIndexOf
// .indexOf -> mencari index suatu data
// .lastIndexOf -> mencari index suatu data

const characters = 'Purwadhika Digital School';
console.log(characters.indexOf('a'));
console.log(characters.lastIndexOf('a'));

//search
// .search(findText) -> mencari suatu karakter, outputnya berupa boolean
const Description = 'Belajar Web Development';
console.log(Description.search('W'));


