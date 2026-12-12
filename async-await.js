async function GetPosts(params) {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');

        if (!res.ok) throw new Error('Fetch failed!');

        const data = await res.json();

        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

GetPosts();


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

async function Main(params) {
    try {
        const res = await DeleteItem();
        console.log(res);
        const res1 = await DeleteItem();
        console.log(res1);
        const res2 = await DeleteItem();
        console.log(res2);
        const res3 = await GetItem();
        console.log(res3);
    } catch (error){
        console.log('>>>');
        console.log(error);
    }
}

Main();