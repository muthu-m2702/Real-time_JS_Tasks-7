const birthYear = prompt("Enter your birth year:");

const currentYear = new Date().getFullYear();

const age = currentYear - birthYear;

console.log("Your age is " + age);