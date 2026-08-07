// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler

const student = {
    name: "Naim",
    age: 21,
    department: "CSE"
};

// Object.Keys
console.log(Object.keys(student));
Object.keys(student).forEach(key => {
    console.log(key, student[key]);
    
});

//Object.values
console.log(Object.values(student));
Object.values(student).forEach(value => {
    console.log(value);
});

// Object.entries
console.log(Object.entries(student));
Object.entries(student).forEach(([key, value]) => {
    console.log(key, value);
});

//for...of with Object.entries()
for (const [key, value] of Object.entries(student)) {
    console.log(key, value);
}

//Using map()
const result = Object.keys(student).map(key => {
    return `${key}: ${student[key]}`;
});
console.log(result);

//Using filter()
const filtered = Object.entries(student).filter(([key, value]) => {
    return typeof value === "string";
});
console.log(filtered);

//Using reduce()
const res = Object.entries(student).reduce((acc, [key, value]) => {
    if (typeof value === "string") {
        acc[key] = value;
    }
    return acc;
}, {});
console.log(res);

//Combining them
let employees = [10000,2000,7000,8000]
const total = employees
    .filter(emp => emp >= 7000)
    .reduce((sum, emp) => sum + emp, 0);

console.log(total);