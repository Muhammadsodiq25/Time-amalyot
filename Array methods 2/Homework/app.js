// 1
let numbers1 = [4, 12, 34, 45];
let numbers1Freach = numbers1.forEach((number) => {
  console.log(numbers1 * 3);
});

console.log("");

// 2
let names = [
  "Akbarshox",
  "Abdulbosit",
  "Rahmatullo",
  "Muhammadsodiq",
  "Abdulaziz",
  "Ahmad",
];
let namesFreach = names.forEach((hello) => {
  console.log("Salom, " + hello);
});

console.log("");

// 3
let numbers2 = [
  23,
  23,
  4,
  34,
  5,
  4,
  5,
  5,
  34,
  63,
  4,
  24,
  665,
  75,
  452,
  5,
  34,
  7,
  57,
  2,
  35,
  54,
  67,
  5,
  53,
  7,
  78,
  75,
  4,
  56,
  7,
  7,
  345,
  35,
  77,
  7,
  63,
  44,
  6,
  8,
  56,
  53,
  ,
  78,
];
let numberFreach = numbers2.forEach((top_juft) => {
  if (top_juft % 2 === 0) {
    console.log("Bu juft son: " + top_juft);
  } else {
    console.log("Bu toq son: " + top_juft);
  }
});

console.log("");

// 4
let numbersArray = [];
numbers2.map((psh) => {
  numbersArray.push(psh + 10);
});

console.log(numbersArray);

console.log("");

// 5
let names2 = [];
names.map((up) => {
  names2.push(up.toUpperCase());
});

console.log(names2);

console.log("");

// 6
let secondArray = [];
numbers2.map((number) => {
  secondArray.push(number * 2);
});

console.log(secondArray);

console.log("");

// 7
let num = [
  2,
  3,
  34,
  5,
  54,
  6,
  56,
  767,
  86,
  ,
  ,
  4,
  34345,
  46,
  ,
  2,
  3,
  42,
  3,
  4,
  23,
];
let filterNumber = num.filter((number) => {
  return number > 10;
});

console.log(filterNumber);

console.log("");

// 8
names = ["Jasur", "Tohir", "Ahmad", "Axror"];
let filterNames = names.filter((name) => {
  return name.includes("a");
});

console.log(filterNames);

console.log("");

// 9
let nums = [23, 34, 6, 456, 567, 34, 5345, 356];

let reduecedNumber = nums.reduce((acumlator, curVal) => {
  return acumlator + curVal;
}, 0);

console.log(reduecedNumber);

console.log("");