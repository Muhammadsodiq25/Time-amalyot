// 1
let fruits = ["apple", "banana"];
fruits.push("orange");
console.log(fruits);

// 2
let colors = ["red"];
colors.push("green", "blue");
console.log(colors);

// 3
let cities = ["Tashkent", "Samarkand", "Bukhara"];
cities.pop("");
console.log(cities);

// 4
animals = ["cat", "dog", "rabbit"];
animals.pop();
console.log(animals);

// 5
let numbers = [10, 20, 30, 40];
numbers.shift();
console.log(numbers);

// 6
letters = ["a", "b", "c"];
letters.shift();
console.log(letters);

// 7
let cars = ["BMW", "Audi"];
cars.unshift("Tesla");
console.log(cars);

// 8
let names = ["Ali", "Vali"];
names.unshift("Sami");
console.log(names);

// 9
let students = ["Aziz", "Jasur", "Madina"];
students.splice(1, 1, "Dilshod");
console.log(students);

// 10
let foods = ["bread", "milk", "cheese"];
foods.splice(2, 0, "butter");
console.log(foods);

// 11
let phones = ["iPhone", "Samsung", "Nokia"];
console.log(phones.indexOf("Samsung"));

// 12
let toys = ["ball", "car", "bear"];
console.log(toys.indexOf("doll"));

// 13
let nums = [1, 2, 3, 4];
nums.reverse();
console.log(nums);

// 14
let text = ["a", "b", "c"];
text.reverse();
console.log(text);

// 15
let arr = [1, 2, 3, 4];
arr.fill(0);
console.log(arr);

// 16
let letters2 = ["a", "b", "c", "d"];
letters2.splice(1, 2, "x", "x");
console.log(letters2);

// 17
let words = ["I", "love", "JS"];
console.log(words.join(" "));

// 18
let codes = ["U", "Z", "B"];
console.log(codes.join("-"));

// 19
let boys = ["Ali", "Vali"];
let girls = ["Madina", "Dilnoza"];
console.log(boys.concat(girls));

// 20
let num1 = [1, 2];
let num2 = [3, 4];
console.log(num1.concat(num2));

