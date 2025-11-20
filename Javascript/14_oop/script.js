// object literal
const student = {
fullName : "Naim",
    marks : 92,
    printMarks : function () {
        console.log(this.fullName);
    }
}

student.printMarks();
console.log(student["marks"]);
//Dyanmic nature of object
student.fullName = "Golam Asraful Naim"; //Dynamically change the value of the object
Object.freeze(student);
student.marks = 90; // This won't work
console.log(student.marks);
console.log(student.hasOwnProperty("marks"));   // It returns true if the object has the specified property, otherwise false.

// object cloning
let dest = {...student};
console.log(dest);

// combined object
const ob1 = {
    x:1,
    y:2
};

const ob2 = {
    a:1,
    b:2
};

//const objFinal = Object.assign({},ob1,ob2);
const objFinal = {...ob1,...ob2};  // Modern way
console.log(objFinal);

const emp = {
    calcTax(){
        console.log("tax rate is 10%");
    }
}
const emp1 = {
    salary : 10002,
}
emp1.__proto__ = emp;

// Class
// class in a program code template for creating objects
class Toyota {
    constructor(brand){
        console.log("Crating new object");
        this.brandName = brand;
    }
    start(){
        console.log("Start");
    }
    stop(){
        console.log("stop");
    }

    //setBrand(brand){
    //    this.brandName = brand;
    //}
}

// object of class
let fortuner = new Toyota("Mark");
//fortuner.setBrand("Mark");
console.log(fortuner);

// Inheritance

class parentI{
    constructor(){
        this.species = "homo sapiens";
    }
    hello(){
        console.log("hello");
    }
    work(){
        console.log("No");
    }
}

class childI extends parentI{
    constructor(branch){
        super();
        this.branch = branch;
    }
    work(){
        console.log("Yes");
    }
}
let obj = new childI();
let cld = new childI("Software engineer");
console.log(cld);
console.log(obj);

