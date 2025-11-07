// 1 - Ichida massivlar bo‘lgan massivni tekis bir qatorli massivga o‘tkazing.
let flattedArray = [[1, 2], [3, 4], [5]];
console.log(flattedArray.flat(3));

// 2 - Massivdagi obyektlardan yoshi 18 dan katta va ismida "a" harfi bo‘lganlarni toping.
let users = [
  { name: "Ali", age: 25 },
  { name: "Vali", age: 17 },
  { name: "Sami", age: 20 },
  { name: "John", age: 30 },
];

let userRs = users.filter((user) => {
  return user.age > 18 && user.name.toLowerCase().includes("a");
});

console.log(userRs);

// 3 - Massivda birinchi musbat sonni topish.
let musbat = [-3, -2, -1, 0, 1, 2, 3];
console.log(musbat.find((s) => s > 0));

// 4 - Massivda 5 ga teng bo‘lgan elementning indexini topish.
let findI = [1, 2, 3, 4, 5];
console.log(findI.indexOf(5));

// 5 - Massivda kamida bitta juft son borligini tekshirish.
let sm = [1, 3, 5, 7];
console.log(sm.some((s) => s % 2 == 0));

// 6 - Massivdagi barcha elementlar musbat ekanligini tekshirish.
let mt = [1, 2, 3, 4];
console.log(mt.every((s) => s > 0));

// 7 - Massivni birlashtirib, stringga aylantirish.
let joinStr = [1, 2, 3, 4];
console.log(joinStr.join("-"));

// 8 - Berilgan ma'lumot array bo‘lishini tekshirish.
let fuu = [1, 2, 3, 4, 5];
console.log(fuu.fill(9));

// 9 - Massivdagi elementning oxirgi uchrashgan indeksini topish.
let s = [1, 2, 3, 4, 3];
console.log(s.lastIndexOf(3));

// 10 - Massivdagi har bir sonni kvadratiga oshirib, faqat musbat bo'lganlarni ajratib olish.
let kv = [-1, -2, -3, 4];
let g = [];
let kvRs = kv.map((s) => {
  s ** 2;
  if (s > 0) {
    g += s;
  }
});
console.log(g);

// 11 - Faoliyatlar bo‘yicha eng katta daromadni toping, faqat musbat daromadlar bilan.
let x = [100, -50, 200, 300, -100];
let y = x
  .filter((s) => s > 0)
  .reduce((acumlator, curVal) => acumlator + curVal, 0);
console.log(y);

// 12 - Massivdagi barcha qiymatlarni kvadratga oshirib, umumiy yig‘indisini hisoblash.
let h = [1, 2, 3, 4];
let j = h
  .map((s) => s * 2)
  .reduce((acumalotor, curVal) => acumalotor + curVal, 0);
console.log(j);

// 13 - Massivdagi obyektlar asosida umumiy statistikalarni olish.
let k = [{ price: 30 }, { price: 20 }, { price: 50 }];
let l = k.reduce((acumlator, curVal) => {
  return acumlator + curVal.price;
}, 0);
console.log(`{totalPrice: ${l}}`);

// 14 - Id'si 3 bo‘lgan foydalanuvchini topish.
let users2 = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];
let z = users2.find((s) => s.id === 3);
console.log(z);

// 15 - Berilgan massivdagi musbat va manfiy sonlar sonini, shuningdek, musbat sonlar yig‘indisini va eng kichik musbat sonni toping.
let sonalr = [-5, 3, 7, 2, -1, 6];
let musbatcount = sonalr.filter((s) => s > 0);
let manfiycount = sonalr.filter((s) => s < 0);

let result = {
  positiveCount: musbatcount.length,
  negativeCount: manfiycount.length,
  positiveSum: musbatcount.reduce(
    (acumalotor, curVal) => acumalotor + curVal,
    0
  ),
};
console.log(result);

// 16 - Har bir foydalanuvchining yoshini 1 ga oshirib, faqat 18 va undan katta yoshdagi foydalanuvchilarni ajratib olish.
let ageFilter = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 19 },
  { name: "Charlie", age: 20 },
];

let filteredAges = ageFilter.filter((s) => s.age > 18).map((s) => s.age + 1);
console.log(filteredAges);

// 17 - Nested massivni tekislab, barcha sonlarning yig‘indisini topish.
let nestedArray = [
  [1, 2],
  [3, 4],
  [5, 6],
];

let sortedArray = nestedArray
  .flat(3)
  .reduce((acumalotor, curVal) => acumalotor + curVal, 0);
console.log(sortedArray);

// 18 - Berilgan massivdagi faqat musbat sonlarning kvadratlarini olish va ularni tartiblangan holda qaytarish.
let kv2 = [1, -2, 3, -4, 5];
let kv2Sorted = kv2.filter((s) => s > 0).map((s) => s ** 2);
console.log(kv2Sorted);