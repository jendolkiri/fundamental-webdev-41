




// step 01 Deklarasi input
const phoneNumber = 6287822114455;

// step 02 Konversi ke string
const phoneNumberToString = phoneNumber.toString();

// step 03 Ambil digit phone number yang ingin ditampilkan
const showPhoneNumber = phoneNumberToString.slice(0, phoneNumberToString.length-3);

console.log(`${showPhoneNumber}***`);

// soal nomor 1 dan 2
const Panjang = 5;
const Lebar = 3;
const LuasPersegi = Panjang * Lebar
const KelilingPersegi = 2 * (Panjang + Lebar);
console.log(LuasPersegi);
console.log(KelilingPersegi);

//soal nomor 3
const jari_jari = 5;
const phi = 3.142;
const Diameter = 2 * jari_jari;
const Keliling = 2 * phi * jari_jari;
const Luas = phi * jari_jari**2;
console.log('Diameter', Diameter);
console.log('Keliling', Keliling);
console.log('Luas', Luas);

//soal nomor 4
const sudutA = 80;
const sudutB = 65;
const sudutTotal = 180;
const sudutC = sudutTotal - (sudutA + sudutB);
console.log(sudutC);

//soal nomor 5 
const totalHari = 400;
const Tahun = Math.floor(totalHari / 365);
const sisaHari = totalHari % 365;
const Bulan = Math.floor(sisaHari / 30);
const Hari = sisaHari % 30;
console.log(`${Tahun} Tahun, ${Bulan} Bulan, ${Hari} Hari`);

const TotalHari = 366;
const tahun = Math.floor(TotalHari / 365);
const SisaHari = TotalHari % 365;
const bulan = Math.floor(SisaHari / 30);
const hari = SisaHari % 30;
console.log(`${tahun} Tahun, ${bulan} Bulan, ${hari} Hari`);

//soal nomor 6
const tglAwal = new Date('2022-01-20');
const tglAkhir = new Date('2022-01-22');

const selisihMs = tglAkhir - tglAwal;
const selisihHari = Math.floor(selisihMs / (1000 * 60 * 60 * 24));
console.log(selisihHari , 'Hari');