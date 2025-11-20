// get attribute
let div = document.querySelector("div");
let id = div.getAttribute("id");
let n = div.getAttribute("name");
console.log(id);
console.log(n);

// set attribute

let p = document.querySelector("p");
p.setAttribute("class","pp");

// style

div.style.backgroundColor = "hotpink";
div.style.fontSize = "20px";
div.style.visibility = "visible";

//  insert element

let btn = document.createElement("button");
btn.innerText = "Click";

// append adds at the end of node
div.append(btn);

// prepend adds at the start of node
div.prepend(btn);

// before adds at the start of node(outside)
div.before(btn);

// after adds at the end of node(outside)
div.after(btn);

//  delete a node
let sp = document.querySelector("span");
sp.remove();

// add a new class from css to paragraph
p.classList.add("newClass");