// // 92
// let sonlar = [1, 2, 3, 4, 5, 6];
// console.log(sonlar.map((item) => item % 2 == 0));
// console.log(sonlar.filter((item) => item % 2 == 0));

// // 93
// let r = [1, 2, 3, 4];
// console.log(r.map((n) => n * 2));

// // 94
// let i = [5, 10, 15];
// console.log(i.reduce((acc, curr) => acc + curr, 0));

// // 95
// let s = [1, 2, 2, 3, 4, 4, 5];
// let t = s.filter((itme, index) => s.indexOf(itme) == index);
// console.log(t);

// Homework
// 96
let numbers = [10, 20, 5, 40, 15];
console.log(Math.max(...numbers));

// 98
let g = [1, 2, 3, 4];
console.log(g.join(","));

// 99
let fruits = ["apple", "kiwi", "banana", "pear"];
let fruitsRs = fruits.filter((s) => {
  return s.length > 4;
});
console.log(fruitsRs);

// 100
let m1 = [1, 2, 3];
let m2 = [4, 5, 6];
let m3 = m1.concat(m2);
console.log(m3);

// 102
let z = [10, -5, 20, -15, 30];
let q = z.filter((s) => {
  return s < 0;
});
console.log(q);

// 105
let y = [3, 5, 7];
let u = y.map((s) => {
  return s + 1;
});
console.log(u);

// 106
let x = [5, 10, 15, 20].includes(10);
console.log(x);

// 108
let v = [[5, -10, 15]];
let res = v.some((c) => v < 0);
console.log(res);

// 109
let fruits2 = ["apple", "banana", "cherry"];
console.log(fruits2.join(" - "));

// 110
numbers = [2, 3, 4];
let b = numbers.reduce((acumlator, curVal) => {
  return acumlator * curVal;
});
console.log(b);

