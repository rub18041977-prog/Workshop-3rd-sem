// class Hello(
//     name= "Rashi";
//     show(){
//         console.log("Hello "+this.name);
//     }
//     let h=new Hello();
//     h.show();
    
//     class Hello2{
//     faculty = "Rashi";
// }
// let h1 = new Hello2();
// console.log(h2.faculty);

// class Student {
//     constructor(rollNo, name, age) {
//         this.rollNo = rollNo;
//         this.name = name;
//         this.age = age;
//     }

//     display() {
//         console.log("RollNo: " + this.rollNo);
//         console.log("Name: " + this.name);
//         console.log("Age: " + this.age);
//     }
// }
// let s = new Student();
// let s1 = new Student(34, "Rashi", 20);
// s1.display();


//With constructor
// class Hello5{
//     static name= "Example of static method with instance variable";
//     constructor(){
//         this.instanceVar = "Instance variable";
//     }
//     show(){
//         console.log("Static variable: " + Hello5.name);
//         console.log("Instance variable: " + this.instanceVar);
//     }
// }
// let h5 = new Hello5();
// h5.show();



//static method with instance without constructor
// class Hello5 {
//     static name = "Example of static method";
//     instanceVar = "Instance variable";
//     static show(obj) {
//         console.log("Static variable: " + Hello5.name);
//         console.log("Instance variable: " + obj.instanceVar);
//     }
// }
// let h5 = new Hello5();
// Hello5.show(h5);


class Student {
    static totalStudents = 0;
    constructor(rollNo, name, marks) {
        this.rollNo = rollNo;
        this.name = name;
        this.marks = marks;
        Student.totalStudents++;
    }
    display() {
        console.log("RollNo: " + this.rollNo);
        console.log("Name: " + this.name);
        console.log("Marks: " + this.marks);
        if (this.marks >= 40) {
            console.log("Result: Pass");
        } else {
            console.log("Result: Fail");
        }
        console.log("------------------");
    }
    static displayTotalStudents() {
        console.log("Total Students: " + Student.totalStudents);
    }
}
let s1 = new Student(101, "Rashi", 85);
let s2 = new Student(102, "Aman", 35);
let s3 = new Student(103, "Priya", 72);
s1.display();
s2.display();
s3.display();
Student.displayTotalStudents();



class BankAccount {
    constructor(accountNo, holderName, balance) {
        this.accountNo = accountNo;
        this.holderName = holderName;
        this.balance = balance;
    }
    display() {
        console.log("Account No: " + this.accountNo);
        console.log("Holder Name: " + this.holderName);
        console.log("Balance: " + this.balance);
    }
    deposit(amount) {
        if (amount > this.balance) {
            console.log("Withdrawal not allowed: Insufficient balance");
        } else {
            this.balance = this.balance - amount;
            console.log("Withdrawal successful");
            console.log("Remaining Balance: " + this.balance);
        }
    }
}

let b1 = new BankAccount(101, "Rashi", 5000);

b1.display();

b1.deposit(2000);

b1.display();

b1.deposit(4000);