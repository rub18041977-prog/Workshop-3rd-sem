console.log("Percentage");
function totalMarks(math, english, science){
    return math + english + science;
}

function percentage(total){
    return (total / 300)*100;
}

var total = totalMarks(80, 75, 90);

console.log("Total Marks =", total);
console.log("Percentage =", percentage(total) + "%");