// menggunakan AI
// fetch('https://jsonplaceholder.typicode.com/posts')
// .then(response => response.json())
// .then(data => {
//     console.log(data);
// })

// .catch(error => {
//     console.log('Terjadi Error:', error);
// })



// FETCH : Berfungsi untuk request call API (promise based)
fetch('https://jsonplaceholder.typicode.com/posts')
.then((res) => {
    if (!res.ok) throw new Error('Fetch failed');

    return res.json(); // Convert JSON ke Object JS
})

.then((res) => {
    console.log(res);
})
.catch((err) => {
    console.log(err);
})