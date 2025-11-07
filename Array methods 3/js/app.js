// Array - some, every, find, flat
// some() - || (OR) => hech bo'lmaganda 1 ta true shart bo'lsa natija true bo'ladi
let a = [1, 2, 3, 4, 5, 6, 7];
let res = a.some((c) => a % 3 === 0);
console.log(res);

// every() - && (AND) => har bir element shartni bajarishi kerak
let b = [2, 4, 6, 8, 9];
let result = b.every((n) => n % 2 === 0);
console.log(result);

// filter() => shartga mos hammasini qaytaradi
let d = [2, 5, 10, 20, 30, 40];
console.log(d.filter((h) => h >= 20));

// find() => shartga mos birinchisini qaytaradi
let h = [98, 56, 678, 20, 1, 4];
console.log(h.find((d) => d < 50));

// map() => yangi array qaytaradi
let w = [2, 3, 5, 6, 7, 8, 10, 24, 67];
console.log(w.map((item) => item * 2));

// forEach() => natija qaytaradi
let m = [2, 4, 6, 8, 19];
let y = m.forEach((item) => {
  console.log(item * 2);
});

// split, reverse, join
let ism = "Sunnat";
console.log(ism.split("").reverse().join(""));

// flat() => ichma ich arrayni bitta arrayga joylaydi
let o = [1, 2, [3, [4, [5]]], 6];
console.log(o.flat(3));

// Tasks
// 92
let sonlar = [1, 2, 3, 4, 5, 6];
console.log(sonlar.map((item) => item % 2 == 0));
console.log(sonlar.filter((item) => item % 2 == 0));

// 93
let r = [1, 2, 3, 4];
console.log(r.map((n) => n * 2));

// 94
let i = [5, 10, 15];
console.log(i.reduce((acc, curr) => acc + curr, 0));

// 95
let s = [1, 2, 2, 3, 4, 4, 5];
let t = s.filter( ) 
console.log(t);
