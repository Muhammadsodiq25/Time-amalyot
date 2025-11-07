function s(text) {
  return text.indexOf("s");
}

console.log(s("javascript string metodlari"));
//
function inc(text, letter) {
  return text.includes(letter);
}
console.log(inc("javascript string metodlari", "string"));
//
let substr = "java script metodlari";

let res = substr.substring(12);
console.log(res);
//
let ag = "javascript";
let agres = "";
for (let i = 0; i < ag.length; i++) {
  const c = ag[i];
  agres += c.repeat(2);
}

console.log(agres);
//
let replc = "javascript string metodlari";
function replace(text, i, i2) {
  return text.replaceAll(i, i2);
}

console.log(replace(replc, "i", "1"));
//
let txt = "JavaScript String Metodlari";
let index = "";
for (let i = 0; i < txt.length; i++) {
  a = txt[i] + txt.indexOf(txt[i]);
  index += a;
}
console.log(index);
//
let ft = txt.slice(0, 15) + "...";
console.log(ft);
//
let findString = txt.search("Java");
console.log(findString);
//
let trimm = " javascript string metodlari ";
console.log(trimm.trim());
//
replc = "Hello world";
console.log(replc.replace(" ", "_"));
//
let tes = "JavaScript";
console.log(tes.split("").reverse().join(""));
//
let text1 = "JavaScript";
let text2 = "Metodlari";
console.log(text1.concat(text2));
//
console.log(text2.slice(0, 3));
//
let text3 = "JavaScript Metodlari";
console.log(text3.replace("e", ""));
//