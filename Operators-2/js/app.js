// Operators: Logical operator
// Falsy qiymatlar: 0, "", null, undefined, NaN(not a number)
//Trusty - barcah valuega ega qiymatlardir
//&& (and) - ikki shart ham true bo'lsa natija True bo'ladi
console.log(true && true); //true(2-chisi qaytadi)
console.log(false && true); //false
console.log(true && false); //false
console.log(false && true); //false
console.log(false && false); //false(1-chisi qaytadi)
// Ikkita true qiymat kelganda doim 2-chisi qaytadi
console.log("salom" && 1); //1
console.log(25 && "olma"); //olma
console.log(true && 5); //5
//Ikkita false qiymat kelganda doim 1-chisi qaytadi
console.log(0 && null); //0
console.log("" && undefined); //""
console.log(false && null); //false

// || (or) - ikki shartdan bittasi true bo'lsa true qaytadi

console.log(true || true); //true (1-chisini oladi)
console.log(false || true); //true 
console.log(true || false); //true
console.log(false || false); //false (2-chisini oladi)

// Ikkita true || bilan ishlatilsa 1-true qiymat qaytadi
console.log(5 || true); //5
console.log(null || undefined); //undefin

// ! (not) - inkor
console.log(!true); //false
console.log(!false);//true
console.log(!2);//false
console.log(!null); //true


// telegram kanal: @Dioo1505, 50-728-11-61

//Amaliy misollar
console.log((null || 1) && (0||2)); //2
console.log((undefined && "salom") || 1 || null); //1
console.log(null && 1 && (0 || null));//null
console.log(null || (1 && undefined) || "Hi!");//Hi!
console.log(undefined || (false && 1 && 0));
console.log(7 || (undefined && false && 1) || 0);//7
console.log("salom" || (5 && false) || (undefined && 1));//salom

console.log("");


// Tasks
// console.log((!false && 1) || (!true && 0));
// console.log((true && false) || (!false && 1));
// console.log((!true || 0) && (false && 1));
// console.log((1 && !false) || (!true || 0));
// console.log((!true && 1) || (false || 0));
// console.log((true || false) && (!false && 0));
// console.log((!false || 1) && (!true && 0));
// console.log((false && !1) || (true && false));
// console.log((!true && false) && (0 || true));
// console.log((false && !true) || (1 && true));
// console.log((!false || 0) && (true && false));
// console.log((false && !1) || (true && 0));

console.log((!false || 1) && (!true && 0));
console.log((false && !1) || (true && false));
console.log((!true && false) && (0 || true));
console.log((true && !false) || (!true && 1));
console.log(true && !false || false);
console.log(0 || (!true && 1 && false));
console.log(1 && (true || false));
console.log((!false && 1) || (!true && 0));
console.log((false && !1) || (true && false));
console.log((!true && false) && (0 || true));
console.log((false && !true) || (1 && true));
console.log((!false || 0) && (true && false));
console.log((false && !1) || (true && 0));