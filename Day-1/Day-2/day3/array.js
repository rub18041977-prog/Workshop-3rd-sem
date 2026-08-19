// let arr = [10, 20, 30, 40];
// let sum = 0;
// for(let i=0; i<arr.length; i++){
//     sum+=arr[i];
// }
// console.log(sum);

let str = "Welcome JavaScript";
console.log("Upper Case =", str.toUpperCase());

console.log("Lower Case =", str.toLowerCase());

let message = "JavaScript is easy. JavaScript is powerfull";

console.log(
    "Last Index =",
    message.lastIndexOf("JavaScript")
);

//Slice
console.log(
    "Slice =",
    str.slice(0.7)
);

// Split()

let data = "HTML,CSS,JavaScript";
let result = data.split(",");
console.log("Split =", result);

//Replace

let text = "I Love Java";
console.log(
    text.replace("Java", "JavaScript")
);