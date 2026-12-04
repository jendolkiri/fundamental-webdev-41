//INPUT
//const randomStr = Belajar
//const findChar = a
//output: 3

const randomStr = 'Belajar';
const findChar = 'a';
for(let i=0; i<randomStr.length; i++){
    if(randomStr[i] === findChar){
        console.log(i);
    break;
    }
}
