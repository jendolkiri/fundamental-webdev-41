// FOR IN LOOP
const user = {
    username: 'Immanuel',
    email: 'imm@email.com'
};

for (let key in user){
    console.log(key);
    console.log(user[key]); // user[username] --> user[email]
};