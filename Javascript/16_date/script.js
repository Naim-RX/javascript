const myDate = new Date();
console.log(myDate);
console.log(myDate.toDateString());
console.log(myDate.toLocaleDateString());
console.log(myDate.toLocaleString('default', {
    weekday : "long"
}));

let update = new Date('12-25-2025');
console.log(update);

let myTime = Date.now();
console.log(myTime);

function task(){
    for(let step = 0;step < 1000;step++){
        console.log("Time");
    }
}
let startTime = Date.now();
task();
let endTime = Date.now();
console.log(`the task took ${endTime-startTime} ms` );