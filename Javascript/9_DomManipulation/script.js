// Dom manipulation
let head = document.getElementById("heading");
console.log(head);

let head1 = document.getElementsByClassName("head4");
console.log(head1)

let tag = document.getElementsByTagName("p");
console.dir(tag);


// query selector

let element = document.querySelector("p");  // 1st element
console.dir(element);

let elements = document.querySelectorAll("p") // All element
console.dir(elements);

let h = document.querySelectorAll(".head4");
console.dir(h);

let div = document.querySelector("div");
console.dir(div.innerText);