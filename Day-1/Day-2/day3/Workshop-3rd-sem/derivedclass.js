// create a base class Employee containing IdleDeadline,name, and basicsalary. Initialize them using a constructor and create a method calculateSalary() that returns the basic calculateSalary. Create a derived class manager that adds an incentive StylePropertyMap. Use super() to initialize inherited properties and override calculateSalary() so that a manager's total salary is claculated as basicSalary + incentive. Create objects of both classes and display their salaries.

// // Base class
// class Employee {
//     constructor(id, name, basicSalary) {
//         this.id = id;
//         this.name = name;
//         this.basicSalary = basicSalary;
//     }
//     calculateSalary() {
//         return this.basicSalary;
//     }
// }
// // Derived class
// class Manager extends Employee {
//     constructor(id, name, basicSalary, incentive) {
//         super(id, name, basicSalary);
//         this.incentive = incentive;
//     }
//     // Method overriding
//     calculateSalary() {
//         return this.basicSalary + this.incentive;
//     }
// }
// // Creating objects
// let employee1 = new Employee(101, "Rashi", 30000);
// let manager1 = new Manager(102, "Priya", 50000, 10000);
// // Display salaries
// console.log("Employee Salary:", employee1.calculateSalary());
// console.log("Manager Salary:", manager1.calculateSalary());










function printName(){
    setTimeout(() => {
        console.log("Rashi");
    }, 2000);
}
printName();
console.log("Welcome");