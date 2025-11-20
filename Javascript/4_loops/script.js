// for loop

for(let i=0;i<3;i++){
    console.log("Hello world");
    console.log(i);
}

//  while loop
let a=3;
while(a>0){
    console.log(a);
    a--;
}

// do - while loop
do{
    console.log(a);
    a++;
}while(a < 3);

// for - of loop
// helps iterate on string and array

let str = "java";
for(let i of str){  // iterator
    console.log(i);
}

//  for - in loop
// works for object
let student={
    name : "Naim",
    roll: 957
}

for(let key in student){
    console.log("Key->" ,key , "value->" ,student[key]);
}

// prac question 
let num = "10";
let n;
n = prompt("Guess a Number: ")
while(num !== n){
    n = prompt("Wrong Number, Guess again: ");

}
console.log("congratulation");