// /*
// const student1 = {
//     firstName: 'Akbarxshox',
//     lastName: 'Rasuljanov',
//     age: 14,
//     isGraduated: false,
// };
// */

// /*
// const student2 = {
//     firstName: 'Akbarxshox',
//     lastName: 'Rasuljanov',
//     age: 14,
//     isGraduated: false,
// };
// */

// // console.log(student1);
// // console.log(student2);

// //Object ichidan ma'lumot olish

// /*
// console.log(student1.firstName);
// console.log(student1.lastName);

// let info = `${student1.firstName} ${student1.lastName} ${student1.age} yoshda`;

// console.log(info);


// let reqKey = prompt("Sizga qanday ma'lumot kerak? firstName, lastName, age, isGraduated");

// setTimeout(() => {
//     console.log(student1[reqKey]);

// }, 1000);
// */

// //Object ichidagi ma'lumotni o'chirish
// /*
// console.log(student1);
// delete student1.isGraduated;
// console.log(student1);
// */

// //Object ichiga ma'lumot qo'shish
// /*
// console.log(student2);
// student2.hobby = 'reading books';
// student2["car"] = ' BMW';
// console.log(student2);
// */


// //============ Array ==============
// //      index         0           1           2
// const students = ["Ayubxon", "Abdulaziz", "Ibrohim"];

// console.log(students);
// students[0] = "Dilmurod";
// console.log(students[1]);
// delete students[1]; //o'chirib tashlanganda o'zidan empty bo'sh joy qoldiradi
// students[3] = 'Valixon';
// students[10] = 'Rasuljon'; //bu holatda qo'shilsa, 10 indexgacha empty bilan joyni to'ldiradi
// console.log(students);

//=================== Object ichida array ===================
/*
const user = {
    firstName: 'Anvar',
    lastName: 'Komilov',
    hobbies: ["reading book", 'palying football'],
    money: 10000,
    friends: ['Eshmat', 'Toshmat', 'Bekmurod'],
    isGraduated: true,
    car: undefined,
};

console.log(user.hobbies[0]);
console.log(user.car);
*/

//=================== array ichida boshqa data typelar ===================
/*
const user = [
    'Azimjon',
    'Jalilov',
    26, true,
    ['reading books', 'playing football']
];
*/
// const car = ['BMW', 'M5', 'black', 45000];


//=================== array ichida boshqa object ===================
/*
const students = [
    {
        firstName: 'Akbarshox',
        age: 14,
    },
    {
        firstName: 'Abdulbosit',
        age: 12,
    },
    {
        firstName: 'Rahmatullo',
        age: 12,
    },
];

console.log(students);
*/


//=============== keys, values, entries ================
const user = {
    firstName: 'Anvar',
    lastName: 'Komilov',
    isGraduated: false,
    age: 22,
};
/*
const keys = ['firstName', 'lastName', 'age'];
const values = ['Anvar', 'Komilov', 22];
const keysValues = [
    ['firstName', "Anvar"],
    ['lastName', 'Komilov'],
    ['age', 22],
];
*/


const keys = Object.keys(user);
const values = Object.values(user);
const keysValues = Object.entries(user);

console.log(keys);
console.log(values);
console.log(keysValues);

