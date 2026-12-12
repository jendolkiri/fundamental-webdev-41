// CALLBACK
// Indirect Callback
function Sum(num1, num2, cb){
    return cb(num1 + num2);
}

function output(result){
    return result;
}

console.log(Sum(5, 3, output));


// Direct Callback
function Sum(num1, num2, cb){
    return cb(num1 + num2);
}

console.log(Sum(5, 3, (result) => {
    return result;
}));


// sebenernya kita secara tidak sadar sudah memakai callback function, contohnya:
// array.forEach((item, index) => {})
// array.map((item, index) => {})
// array.filter((item, index) => {})
// ketiga item diatas sudah memakai callback function cuma pakai array