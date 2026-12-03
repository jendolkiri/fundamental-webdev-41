// VARIABLE : UNTUK MENYIMPAN DATA/INFORMASI
// SYNTAX VAR (SPASI) NAMAVARIABLE
var programName = 'JCWD';
console.log(programName);

//RULES PEMBUATAN VARIABLE
//1. Nama variable tidak boleh ambigu
var streetname = 'Bung Karno';

//2. Nama variable bisa ditulis dengan format camelCase, PascalCase, snake_case
var studentName;
var StudentName;
var student_name;

//contoh student score module01
var studentScoreModule01 = 100;
var StudentScoreModule01 = 90;
var student_score_module01 = 70;
console.log(studentScoreModule01);
console.log(student_score_module01);

//3. Nama variable tidak boleh diawali dgn angka atau spesial karakter (kecuali _ dan $)
//var 5tudent; tidak boleh
//var @student; tidak 
//var !student;
var _student; // boleh
var $tudent; // boleh

//                                  var    x    let     x   const
// Nama variable boleh diduplikat   YES         NO          NO
var studentScore = 100;
var studentScore = 200;
console.log(studentScore);

const programName1 = 'JCWD';
const programName2 = 'JCDM';
console.log(programName);

//isi variable bisa diubah ?         YES        YES         NO
//const examModule01Score = 100;
//examModule01Score = 80;
//console.log(examModule01Score);

//punya aturan scope                NO          YES         YES

const footballName= 'Timnas';
{
    const footballName = 'Malaysia';
    console.log(footballName);
}
console.log(footballName)