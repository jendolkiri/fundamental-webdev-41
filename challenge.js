/*
Disebuah supermarket terdapat banyak product dengan berbagai category, seperti food & beverage
fashion, dan electronic.
01. sebutkan property apa saja yang terdapat ditiap-tiap category product
FoodBeverage
- Nama
- price
- discount
- expiryDate
- weight
- ...

02. Buatkan class untuk tiap tiap category product tersebut
class FoodBeverage{
    name = ''
    price = 0;
    ...

    contructor(...){...}
*/

class Product{
    constructor(name, price, discount, category){
        this.name = name;
        this.price = price;
        this.discount = discount;
        this.category = category;
    }
}

class FoodBeverage extends Product{
    constructor(name, price, discount, expiryDate, weight, calories, flavour, category){
        super(name, price, discount, category);
        this.expiryDate = expiryDate;
        this.weight = weight;
        this.calories = calories;
        this.flavour = flavour;
    }
}

class fashion extends Product{
    constructor(name, price, discount, size, color, material, brand, category, gender){
        super(name, price, discount, category);
        this.size = size;
        this.color = color;
        this.material = material;
        this.brand = brand;
        this.gender = gender;
    }
}

const roti = new FoodBeverage('Sari Roti', 15000, 0.05, '12-08-2026', '100g', 0, 'coklat', 'cemilan')
const celana = new fashion('Celana Bahan', 200000, 0.5, 'M', 'Black', 'Katun', 'Levis', 'Santai', 'Men')
console.log(roti);
console.log(celana);