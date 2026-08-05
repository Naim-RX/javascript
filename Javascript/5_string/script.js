let string = "String";
// length of a string
let len = string.length;
console.log(len);

// string indices
console.log(string[0]);
console.log(string[len - 1]);

//  Template literals
// A way to have embedded expression in string

let sen = `This is a template literal`;
console.log(sen);

let ob = {
    item: "pen",
    price: 10
};

console.log("The cost of a", ob.item , "is" , ob.price);  // way 1
let output = `The cost of a ${ob.item} is ${ob.price}`;   // way 2   ${} is string interpolation
console.log(output);

// Escape Characters

console.log("Bangladesh\nRussia")
console.log("Bangladesh\tRussia")


// string method
// Built in function

let s = "Bangladesh"
let s1 = s.toUpperCase();
console.log(s1);
let s2 = s1.toLowerCase();
console.log(s2);


let s3 = "  Naim   Asraful    ";
console.log(s3.trim()); // remove white spaces


console.log(s.slice(0,3));

let s4 = s.concat(s3);
console.log(s4);


let s5 = s.replace("B","b");
console.log(s5);

let str = "Mind, Power, Power, Soul";
let part = str.replaceAll("Power", "Space");
console.log(part)