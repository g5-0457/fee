//variables
var name = "Virat";
var roll_no = 18;
var cgpa = 9.76;
var isCR = true;

console.log("Name : " , name);
console.log("Roll.No : ", roll_no);
console.log("cgpa : ",cgpa);
var grade;
const prompt = require('prompt-sync')();
var cgpa = prompt("Please enter your cgpa: ");
cgpa = Number(cgpa);
if (cgpa>= 9.00) {
    grade= "O";
    }
else if (cgpa>=8.00) {
    grade= "A+";
    }
else if (cgpa>=7.00) {
    grade= "A";
}
else {
    grade= "B";
}
console.log("Grade: ", grade); 

console.log();