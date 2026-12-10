// Buatlah fungsi untuk mengkonversi judul kolom lembar Excel ke nomor kolom yang sesuai. 
// ● Contoh: A -> 1 B -> 2 C -> 3 ... Z -> 26 AA -> 27 AB -> 28 ... 
// ● Contoh: ○ Input: AB ○ Output: 28

function columnTitleToNumber(title: string): number {
    let result = 0;

    for(const char of title.toUpperCase()) {
        const value = char.charCodeAt(0) -64;

        result = result * 26 + value;
    }

    return result;
}

console.log(columnTitleToNumber('a'))
console.log(columnTitleToNumber('Z'))
console.log(columnTitleToNumber('aA'))
console.log(columnTitleToNumber('Ab'))
console.log(columnTitleToNumber('ba'))


// Diberikan sebuah array bilangan bulat nums yang tidak kosong, 
// setiap elemen muncul dua kali kecuali satu. Temukan elemen tunggal tersebut. 
// ● Contoh 1: ○ Masukan: nums = [2,2,1] ○ Keluaran: 1 
// ● Contoh 2: ○ Masukan: nums = [4,1,2,1,2] ○ Keluaran: 4 
// ● Contoh 3: ○ Masukan: nums = [1] ○ Keluaran: 1

function singleNumber(nums: number[]): number {
    let result = 0;

    for (const num of nums) {
        result ^= num;
    }

    return result;
}

console.log(singleNumber([2, 2, 1]));
console.log(singleNumber([4, 1, 2, 1, 4]));
console.log(singleNumber([1]));


// Diberikan dua string s dan t, kembalikan true jika t adalah anagram dari s, dan false jika 
// sebaliknya. ● Anagram adalah kata atau frasa yang dibentuk dengan menyusun ulang huruf-huruf 
// dari kata atau frasa lain, biasanya menggunakan semua huruf asli tepat sekali. 
// ● Contoh 1: ○ Masukan: s = "anagram", t = "nagaram" ○ Keluaran: true 
// ● Contoh 2: ○ Masukan: s = "rat", t = "car" ○ Keluaran: false

