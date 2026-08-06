function myfunction() {
    console.log("This is a function");
}

myfunction();
function sum(a, b) {
    return a + b;
}

console.log(sum(5, 5));

// Arrow function
const arsum = (a, b) => {
    console.log(a + b);
}

const pHello = () => {
    console.log("Hello");
}

// self invok function
(function (message1, message2) {
    console.log("self invoking function", message1, message2);
})("Hello", "world");


let math = function (x, y) {
    return x + y;
}
console.log(math(3, 4));

// Method
const obj = {
    multiply(x, y) {
        return x * y;
    },
};
console.log(obj.multiply(1,2))

//closure
function solve(number) {  // 5 is passed to number
    return function (number) {  // 10 is passed to number
        return number * number;
    }
}
let ans = solve(5);
let finalAns = ans(10);
console.log(ans) //[Function (anonymous)]
console.log(finalAns);  // 100

//array of functions
const arr = [
    function (a, b) {
        return a + b;
    },
    function (a, b) {
        return a * b;
    }
]
let first = arr[0](1, 2);
console.log(first); // 3