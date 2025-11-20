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
let newA = arr.filter((val) =>{
    return val % 2 == 0;
}) 
console.log(newA);

// Reduce
const r = arr.reduce((res,curr) => {
    return res+curr;
})
console.log(r);


