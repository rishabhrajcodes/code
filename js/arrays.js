// const fruits = ["Apple", "Mango", "Orange", "Banana"];

// const result = fruits.slice(1, 3);

// console.log(result);

const fruits = ["Apple", "Mango", "Orange"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// map() creates a new array by transforming every element of an existing array

// const numbers = [1, 2, 3, 4];

// const doubled = numbers.map(num => num * 2);

// console.log(doubled);

// filter() creates a new array containing only elements that satisfy a condition

// const numbers = [5, 10, 15, 20, 25];

// const result = numbers.filter(num => num > 10);

// console.log(result);

const numbers = [10, 20, 30, 40];

const sum = numbers.reduce((total, num) => {
    return total + num;
}, 0);

console.log(sum);