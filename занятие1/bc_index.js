// console.log("Hello world!!!");

// 1. let
let userName = 'Ilya'
// some code
userName = 'Arnold'

// console.log(userName);

// 2. const
const isAdmin = true;
// isAdmin = false;


// типы данных
// 
//1. number

const userAge = 20;
let poepleCount = 10;

console.log(-poepleCount / 0)
console.log(poepleCount / 0)
console.log('test' / 0)

//2. string

let adminName = 'Ilya';
adminName = `Arnold ${adminName}`;

console.log(adminName);

//3. boolean

const isSuperAdmin = true;
const hasTail = false;

//4. null

const apples = null;

console.log(apples)

//5. underfined

let car;

console.log(car)

//6. symbol
const id = Symbol('id');
const id2 = Symbol('id');

console.log(id != id2);

//7. bigint

const bigData = 1543636912148545156452146n;

console.log(bigData)

//8. object

const user = {
    name: 'Arnold',
    age: 34
};

user.age = 35;
user.car = 'AUDI';

//обращение через точку
console.log(user.name); 
//обращение через динамический ключ
const key = 'name'
console.log(user[key]);


//массив

const articles = ['О кошках', 'О природе', 'О собаках'];

console.log(articles[0]);

console.log(typeof(articles));
console.log(typeof(id));
console.log(typeof(apples));
console.log(typeof(car));
console.log(typeof(console.log));
