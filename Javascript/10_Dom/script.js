//  events

let btn1 = document.querySelector("#btn1");
btn1.onclick = (e) =>{
    // event object
    console.log(e.type);
    console.log(e.target);
    

    console.log("clicked")
}


let box = document.querySelector("div");
box.onmouseover = () => {
    console.log("box");
}

// Event listener
btn1.addEventListener("click",() => {
    alert("hello");
});
let handler = () => {
    alert("hello2");
}

btn1.addEventListener("click",handler);
btn1.removeEventListener("click",handler);

// change inner text
let headTitle = document.querySelector(".inText");
headTitle.innerText = headTitle.innerText + " Naim";

// Create element
let learnBtn = document.createElement("button");
learnBtn.innerText = "Learn More";

let hero = document.querySelector(".hero");
hero.append(learnBtn);

// append a item
function addFunction(names){
    const li = document.createElement('li');
    li.appendChild(document.createTextNode(names));
    document.querySelector('ul').appendChild(li);
}

addFunction('orange');

// edit name
const editF = document.querySelector('li:first-child');

editF.innerText = 'grape';