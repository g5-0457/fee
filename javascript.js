console.clear();
console.log("\t\tHello");
console.log("\n");

//VARIABLES
var name = "Raj";
var roll_number = 1001;
var cgpa = 7.99;
var isCr = false;
console.log("Name : " + name + "\nCgpa : " + cgpa);
console.log(isCr);
var grade = "O";
console.log("Grade is :", grade);
console.log();
if(cgpa >= 9.00){
    grade = "O"
}else if(cgpa >=8.00){
    grade = "A+"
}else{
    grade = "B"
};
console.log("Grade is : ",grade);
console.log();

const prompt = require("prompt-sync")();
var cgpa = prompt("please enter your marks: ");
console.log();
if(cgpa >= 9.00){
    grade = "O"
}else if(cgpa >=8.00){
    grade = "A+"
}else{
    grade = "B"
};
console.log("Grade is : ",grade);