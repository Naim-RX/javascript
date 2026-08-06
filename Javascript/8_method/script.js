let arr = [1,2,3,4,5];

arr.forEach(function printval(val){
    console.log(val);
})
arr.forEach((val,idx) =>{
    console.log(val,idx);
})

// this returns html collections
const cusClass = document.getElementsByClassName("list");
console.log(cusClass);
// this converts html collections to array
const convertedClass = Array.from(cusClass);
console.log(convertedClass);

// square of a number
let calcSquare = (num) =>{
    console.log(num*num);
}

arr.forEach(calcSquare);

// Map

let newArr = arr.map((val) => {
    return val;
})

console.log(newArr);

const country = new Map([
    ['bn','bangladesh'],
    ['pak','pakistan']
]);

country.set('bhu','bhutan');

for(const [key,value] of country){
    console.log(key , ' :', value);
}

//  Filter
array.filter((element, index, array) => {
    return condition;
});
let newA = arr.filter((val) =>{
    return val % 2 == 0;
}) 
console.log(newA);

// Reduce
array.reduce((accumulator, currentValue) => {
    return updatedAccumulator;
}, initialValue);
const r = arr.reduce((res,curr) => {
    return res+curr;
},0)
console.log(r);
//Count occurrences
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

const count = fruits.reduce((acc, fruit) => {
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
}, {});

console.log(count);
