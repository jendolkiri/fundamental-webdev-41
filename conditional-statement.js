// CONDITIONAL STATEMENTS : Untuk memberikan keputusan

//If
const age = 20;
if (age >= 17); {
console.log('You can create identify card'); //task pertama
console.log ('>>>'); // task kedua
};

if (age >= 17); console.log('You can create an identify card'); // jika hanya 1 task bisa pakai cara ini

//if Else
/* 
    Syntax:

    if(conditional){
        block of code
    }else(conditional){
        block of code
    };
*/
const totalPrice = 100000
const paymentCustomer = 50000

if (paymentCustomer > totalPrice){
    console.log('Payment Success')
}else{
    console.log('Payment Failed')
};

//Nested If
/* 
    Syntax:

    if(conditional){
        block of code
    }else if(conditional){
        block of code
    }else if(conditional){
        block of code
    }...{
    
    }else{
        block of code
    };
*/

const examScore = 50;

if(examScore >= 90){
    console.log('Grade A')
}else if(examScore > 80){
    console.log('Grade B')
}else if(examScore >= 70){
    console.log('Grade C')
}else{
    console.log('Grade D')
};

//Switch Case
const grade = 'A';

switch(grade){
    case 'A':
        console.log('Excellent');
        break;
    case 'B':
        console.log('Good');
        break;
    case 'C':
        console.log('Average');
        break;
    default:
        console.log('Lowest');
}


