// 1. Вывести в терминал строку “Hello World!”
const helloWorld = 'Hello World!';
console.log('Hello World!');

// 2.Создать переменную для каждого типа данных
// 2.1 number
const itNumber = 12;
const itInfinity = itNumber / 0;
const isNaN = helloWorld / 0;
// 2.2 string
const itString = 'строка';
// 2.3 boolean
const itBoolean = true;
// 2.4 null
const itNull = null;
// 2.5 undefined
let itUndefined;
// 2.6 object
const itObject = {
    name: 'Arnold',
    familyName: 'Morozov',
    age: 34,
    car: 'GOLF6',
    admin: true,
};
const itObjectToo = ['Arnold', 'Morozov', 34];
// 2.7 symbol
const itSymbol = Symbol('Arny');
// 2.8 bigint
const itBigint = 1180591620717411303424n;

// 3. Вывести в консоль редактора кода созданные переменные
console.log(
    `number: ${itNumber}, ${itInfinity}, ${isNaN}`, '\n' +
    `string:`, itString, '\n' +
    `boolean:`, itBoolean, '\n' +
    `null:`, itNull, '\n' +
    `undefined:`, itUndefined, '\n' +
    `object1:`, itObject, '\n' +
    `object2:`, itObjectToo, '\n' +
    `symbol:`, itSymbol, '\n' +
    `bigint:`, itBigint
);

console.log('\n')

// 4. Вывести ее тип через оператор typeof и функцию typeof
console.log(
    `itNumber: ${typeof itNumber}, ${typeof(itNumber)}`, '\n' +
    `itInfinity: ${typeof itInfinity}, ${typeof(itInfinity)}`, '\n' +
    `isNaN: ${typeof isNaN}, ${typeof(isNaN)}`, '\n' +
    `itString:, ${typeof itString}, ${typeof(itString)}`, '\n' +
    `itBoolean: ${typeof itBoolean}, ${typeof(itBoolean)}`, '\n' +
    `itNull: ${typeof itNull}, ${typeof(itNull)}`,`- объектом не является, это баг из первой версии JavaScript`, '\n' +
    `itUndefined: ${typeof itUndefined}, ${typeof(itUndefined)}`, '\n' +
    `itObject: ${typeof itObject}, ${typeof(itObject)}`, '\n' +
    `itObjectToo: ${typeof itObjectToo}, ${typeof(itObjectToo)}`, '\n' +
    `itSymbol: ${typeof itSymbol}, ${typeof(itSymbol)}`, '\n' +
    `itBigint: ${typeof itBigint}, ${typeof(itBigint)}`
)






// console.log(`number: ${itIsNumber}, ${itIsInfinity}, ${isIsNaN}`);
// console.log(`string:`, itIsString);
// console.log(`boolean:`, itIsBoolean);
// console.log(`null:`, itIsNull);
// console.log(`undefined:`, itIsUndefined);