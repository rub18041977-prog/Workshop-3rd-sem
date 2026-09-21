// function sum(name, ...args){
//     let total = 0;

//     for(let i of args){
//         total = total + i;
//     }

//     console.log("Hello " + name);
//     console.log("Total = " + total);
// }

// sum("Rashi", 10, 45, 15, 30);
function sum(...args) {
    let total = 0;

    for (let i of args) {
        total = total + i;
    }

    console.log("Sum =", total);
}

let numbers = prompt("Enter numbers separated by space");

let arr = numbers.split(" ").map(Number);

sum(...arr);
