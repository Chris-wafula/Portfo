
let userName = prompt("What is your name?");
alert("Welcome, " + userName + "!");
//Arithmetic operators
let a=2;
let b=3;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a%b);//returns remainder after division

//comparison operators-used to compare two values
//console.log(a==b) //equal to (value comparison)

//console.log(a==b) //strict equal to  (Value & data type)

console.log(a!=b) //not equal to (value)
console.log(a!==b)//strict not equal to (value & data type)
console.log(a>b)//greater than
console.log(a<=b)//less than or equal to\

//operators
//if
let age = 20;

if (age >= 18) {
  console.log("You are an adult.");
}
//if-else
    let isRaining = true;

if (isRaining) {
  console.log("Take an umbrella.");
} else {
  console.log("No need for an umbrella.");
}
//if-else-if-else
    let score = 85;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else {
  console.log("Grade: F");
}
//while
let count = 1;

while (count <= 5) {
  console.log("Count is:", count);
  count++;
}
//do-while
let number = 1;

do {
  console.log("Number is:", number);
  number++;
} while (number <= 3);
//switch
let day = 3;
let dayName;

switch (day) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  case 4:
    dayName = "Thursday";
    break;
  default:
    dayName = "Another day";
}

console.log("Today is", dayName);
let boy=[`guns`,`skins`,`scorestreaks`];
//literal array

let boyy =new Array(`guns`,`skins`,`scorestreaks`); 

const arr = [42, "hello", true, null, undefined, { name: "Alice" }, [1, 2, 3], function () {}, Symbol("sym")];

arr.forEach((item, index) => {
  console.log(`Index ${index}:`, typeof item);
});

//length of the array
//adding an element to the Array
//removing an element to the right and left of the array
