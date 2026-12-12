const carts = ['Kaos', 'Sepatu', 'Celana'];

function DeleteItem(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (carts.length === 0) return reject ('Cannot delete data. Carts already empty!');

            carts.pop();
            return resolve('Delete item success');
        }, 1000);
    })
};

function GetItem(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (carts.length > 0) return resolve(carts);

            return reject('Carts already empty!');
        }, 2000);
    })
};


DeleteItem()
.then((res) => {
    console.log('.then');
    console.log(res);

    return GetItem();
})
.then((res) => {
    console.log('.then GetItem');
    console.log(res);
})

.catch ((err) => {
    console.log('.catch');
    console.log(err);
})