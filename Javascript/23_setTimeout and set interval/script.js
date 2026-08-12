setTimeout(() => {
    console.log("This message is displayed after 2 seconds");
}, 2000);

console.log("This message is displayed immediately");

setInterval(()=>{
    console.log("This message is displayed every 3 seconds");
},3000);

// let container = document.querySelector(".container")
// let a = 0;
// let x = 1;
const widthWithoutScrollbar = document.documentElement.clientWidth;

// setInterval(()=>{
//     const widthWithoutScrollbar = document.documentElement.clientWidth;
//     a +=x*2;
//     container.style.marginLeft = a+"px";
//     if (a == widthWithoutScrollbar-120){
//         x = -1;
//     }
//     if (a == 0){
//         x = 1;
//     }
// },10)

let container = document.querySelector(".container");

let a = 0;
let x = 1;

const containerWidth = 120;

function animate() {
    a += x * 2;
    if (a >= widthWithoutScrollbar - containerWidth) {
        a = widthWithoutScrollbar - containerWidth;
        x = -1;
    }
    if (a <= 0) {
        a = 0;
        x = 1;
    }
    container.style.transform = `translateX(${a}px)`;
    requestAnimationFrame(animate);
}

animate();
