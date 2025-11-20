// closure
function outer() {  // outer function is a closure
    let name = "outer";
    function inner() {  // inner function is a closure
        console.log(name);
    }
    inner();
}
outer();