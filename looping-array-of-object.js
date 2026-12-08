const products = [
    { name: 'Indomie', price: 3100},
    { name: 'Pepsodent', price: 19000}
];

products[0]; // menghasilkan output { name: 'Indomie', price: 3100}
products[0].name //  outputnya "indomie" 
products[0]['price'] // outputnya 3100. bisa juga gunakan products[0].price

for (let i = 0; i < products.length; i++){
    console.log(products[i].name)
    console.log(products[i].price)
}

for (let product of products){
    console.log(product.name)
    console.log(product.price)
}

products.forEach((product) => {
    console.log(product.name);
    console.log(product.price);
})