try {
    console.log("hello world");
    console.log(x);
}
catch (err) {
    console.log(err.name);
    console.log(err.message);
    console.log(err);
}
finally {
    console.log("no matter what happens, I will run")
}

// creating custom error
try {
    console.log(x);
}
catch (err) {
    throw new Error("Declare the variable");
}