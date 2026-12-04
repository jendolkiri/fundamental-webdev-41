//Task. untuk menampilkan kalimat 'hello, JCWD' sebanyak 10x
// console.log('hello, JCWD!');
// console.log('hello, JCWD!');
// console.log('hello, JCWD!');
// console.log('hello, JCWD!');
// console.log('hello, JCWD!');
// console.log('hello, JCWD!');
// console.log('hello, JCWD!');
// console.log('hello, JCWD!');
// console.log('hello, JCWD!');

//FOR LOOP
/* 
    Syntax:
    for(first condition, condition, exit way){
        Block of code
    }
*/
// i=1 1<=10? true
// i=2 2<=10? true
// i=3 3<=10? true
// i=4 4<=10? true
// i=10 10<=10? true
// i=11 11<=10? false
for(let i=1; i<=10; i++){
    console.log(i)
    console.log('Hello JCWD!') //10
};

// i=0 0<3? true
// i=1 1<3? true
// i=2 2<3? true
// i=3 0<3? false
for(let i=0; i<3; i++){
    console.log(i); // 0 -> 1 -> 2
};

//for(let i=0; i<3; i--){ // task ini akan infinity loop
//    console.log(i);
//};


//for(let i=-10; i<10; i++){
//    console.log(i);
//}





// WHILE LOOP
/*
    Syntax:
    while(condition){
        Block of code/task
    }
*/
let i=1;
while(i < 5){
    console.log('Hello, JCWD');
    i++;
}

// DO WHILE
/*
    Syntax:
    do{
        block of code/task
    }while(condition)
*/

let init = 0;
do{
    console.log(init);
    init++;
}while(init <= 5)

{
    let i=0;
    while(i < 0){
        console.log(i);
    }
}

// BREAK    : MENGHENTIKAN LOOPING
// CONTINUE : MELEWATI SATU KALI LOOPING

//BREAK
for(let i=5; i<=10; i++){
    console.log(i); // 5 -> 6 -> 7
    if(i === 7) break;
}

//CONTINUE
for(let i=5; i<=10; i++){
    if(1 === 7) continue;
    console.log(i);
}

const randomStr = 'Belajar WebDev';
for(let i=0; i<randomStr.length; i++){
    console.log(randomStr[i])
}

