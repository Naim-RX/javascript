let marks = [1,2,3];
console.log(marks);

console.log(marks.length);  //length of array

// Array is mutable
marks[0] = 5;
console.log(marks);

// Array methods
let item = ["potato","tomato","mango","orange"];
console.log(item);
// add a item
item.push("apple");
console.log(item);

const fruits = [];
fruits.push("banana", "apple", "peach");
fruits[5] = "mango"; // add "mango" to index 5
console.log(fruits[5]);
console.log(Object.keys(fruits)); // [ '0', '1', '2', '5' ]
console.log(fruits.length);

// delete a item
let deleted = item.pop();
console.log(deleted);
console.log(item);

// to string
console.log(item.toString());


//  concate array
let con = marks.concat(item);
console.log(con);


// add to first pos in array
item.unshift("banana");
console.log(item);

// delete from first pos

item.shift();
console.log(item);


//  slice 
console.log(item.slice(1,3));

// splice -> change original array
item.splice(1,2); // delete item
console.log(item);

item.splice(1,0,"tomato"); // Addes element on 2nd position
console.log(item);

// reverse
const colors = ["red", "yellow", "blue"];
colors[5] = "purple";
colors.reverse();
const newColors = colors.toReversed(); // ['purple', undefined, undefined, 'blue', 'yellow', 'red']

// array constructor
let arr = new Array(1,2,3,4,5,6,7,8,9,10);
console.log(arr);