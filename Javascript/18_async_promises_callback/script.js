//asynchronous programming
console.log("one");
setTimeout(() => {
    console.log("Hello");
}, 4000);
console.log("two");

// callbacks  =>synchronous programming
function sum(a, b) {
    console.log(a + b);
}
function calculator(a, b, sumCallback) {
    sumCallback(a, b);
}
calculator(1, 2, sum);

function getData(dataId, getNextData) {   //getNextData is a callback function
    setTimeout(() => {
        console.log("data", dataId);
        if (getNextData) {
            getNextData();  //getNextData is a callback function
        }
    }, 2000);
}

//callback hell
getData(1, () => {
    getData(2, () => {
        getData(3)
    })
});


// promises
function getData(dataId, getNextData) {
    return new Promise((resolve, reject) => {  //resolve and reject are callback functions of promise object and they are called by the promise object itself 
        setTimeout(() => {
            console.log("data", dataId);
            resolve("success");
            if (getNextData) {
                getNextData();
            }
        }, 4000);
    })
}

let pro = getData(1);
console.log(pro);

let firstPromise = new Promise((resolve, reject) => {
    let success = false;
    if (success) {
        resolve("promise resolved");
    }
    else {
        reject("promise rejected");
    }
})
firstPromise.then((message) => {
    console.log(message);
}).catch((error) => {
    console.log(error);
})

const getPromise = () => {
    return new Promise((resolve, reject) => {
        console.log("Promise is pending");
        resolve("Promise is resolved");
    })
};

let promise = getPromise();
promise.then(() => {
    console.log("promise is resolved");
})

promise.catch(() => {
    console.log("promise is rejected");
})


// chaining of promises
function async() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data 1");
            resolve("success");
        }, 3000);
    })
}
function async1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data 2");
            resolve("success");
        }, 3000);
    })
}
console.log("fetching data...")
let p1 = async();
p1.then((res) => {
    console.log(res);
    console.log("fetching data 2...");
    let p2 = async1();
    p2.then((res) => {  //chaining of promises
        console.log(res);
    });
});

//async await
async function hello() {
    console.log("hello world");
}
hello();

function api() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Weather data displayed");
            resolve(200);
        }, 2000);
    })
}
async function displayData() {  //async function to call api function
    await api(); //await keyword to wait for api function to complete
    await api();
}