/* Buat program untuk menghitung total belanja customer dengan ketentuan
1. apabila total belanja >= 200000 dan memiliki member -> akan mendapatkan discount 5%
2. apabila total belanja >= 200000 dan tidak memiliki member -> akan mendapatkan discount 3%
3. apabila total belanja < 200000 (member/nonmember) -> tidak mendapatkan discount

Example:

    const total_price = 210000
    const isMember = true

    Output:
        Total Belanja   : Rp210000
        Diskon          : 5%
        Potongan        : Rp10500
        Total Bayar     : Rp199500
*/

const TotalPrice = 210000;
const IsMember = true;

if( TotalPrice >= 200000 && IsMember === true) {
    console.log(`
        Total Belanja   : Rp.${TotalPrice.toLocaleString('id-ID')} \n
        Diskon          : 5% \n
        Potongan        : Rp.${TotalPrice * 0.05} \n
        Total Bayar     : Rp.${TotalPrice - TotalPrice * 0.05}
    `);
}else if(TotalPrice >= 200000 && IsMember === false) {
    console.log(`
        Total Belanja   : Rp.${TotalPrice.toLocaleString('id-ID')} \n
        Diskon          : 3% \n
        Potongan        : Rp.${TotalPrice * 0.03} \n
        Total Bayar     : Rp.${TotalPrice - TotalPrice * 0.03}
    `);
}else{
    console.log(`
        Total Belanja   : Rp.${TotalPrice.toLocaleString('id-ID')} \n
        Diskon          : 0% \n
        Potongan        : Rp.${TotalPrice * 0} \n
        Total Bayar     : Rp.${TotalPrice - TotalPrice * 0}
    `);
}







// cara simple 
const total_price = 210000;
const isMember = true;
const minPurchase = 200000;
let discount = 0;
let deduction = 0;
let totalPayment =0;

if(total_price >= minPurchase && isMember === true){
    discount = 0.05;
    deduction = total_price * discount;
    totalPayment = total_price - deduction;
}else if(total_price >= minPurchase && isMember === false){
    discount = 0.03;
    deduction = total_price * discount
    totalPayment = total_price - deduction
}else{
    discount = 0;
    deduction = total_price * discount;
    totalPayment = total_price - deduction;
}

console.log(`
        Total Belanja   : Rp.${total_price.toLocaleString('id-ID')} \n
        Diskon          : ${discount} \n
        Potongan        : Rp.${deduction.toLocaleString('id-ID')} \n
        Total Bayar     : Rp.${totalPayment.toLocaleString('id-ID')}
    `);
