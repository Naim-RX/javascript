const fruits = ['Mango','Banana','Orange','Graps'];

const country = new Map([
    ['Bn','Bangladesh'],
    ['In','India'],
    ['Pk','Pakistan'],
    ['Np','Nepal']
]);

const mycountry  = {
    Bn : 'Bangladesh',
    In : 'India',
    Pk : 'Pakistan',
    Np : "Nepal"
}
const stack =[
    {
        name : 'Mern Stack',
        property : 'Mongo , Express , React , Node',
        foundation : 'Javascript',
        price : 500
    },
    {
        name : 'Mean Stack',
        property : 'Mongo , Express , Angular , Node',
        foundation : 'Javascript',
        price : 300
    },
    {
        name : 'Laravel',
        property : 'Javascript , vue , Mysql',
        foundation : 'PHP',
        price : 500
    }
]

const numbers = [1,2,3];
//ForEach
fruits.forEach(fruit => console.log(fruit));

//fruits.forEach(fruit => return fruit);  foreach cannot return

//Filter
const fruitCap = fruits.filter((fruit)=>fruit.toLowerCase().startsWith('b'));
console.log(fruitCap);

const fruitlen5 = fruits.filter(fruit => fruit.length === 5);
console.log(`fruits with length 5 ${fruitlen5}`);

const fruitG = fruits.filter(fruit => fruit.toLowerCase().includes('g'));
console.log(`fruits with G ${fruitG}`);

let userStack = stack.filter(sk => sk.foundation === 'Javascript');
console.log(userStack);

let nums = numbers.filter(num => {
    return num >1;
})
console.log(`numbers greater than 5: ${nums}`);
//Map

const myNum = numbers.map(num => num+5);
console.log(myNum);

// Reduce

const mytotal = numbers.reduce((acc , curValue) => acc + curValue,0);
console.log(mytotal);