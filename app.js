// 1 math mthods

// let num = parseFloat(prompt("Enter a positive number:"));

// console.log("Number:", num);
// console.log("Round value:", Math.round(num));
// console.log("Floor value:", Math.floor(num));
// console.log("Ceil value:", Math.ceil(num));

// 2

// let num = parseFloat(prompt("Enter a negative floating number:"));

// console.log("Number:", num);
// console.log("Round value:", Math.round(num));
// console.log("Floor value:", Math.floor(num));
// console.log("Ceil value:", Math.ceil(num));


// 3

// let num = parseFloat(prompt("Enter a number:"));

// console.log("The absolute value of", num, "is", Math.abs(num));

// // 4

// var diceValue = Math.floor(Math.random() * 6) + 1;
// document.write("random dice value: " + diceValue);


// 5

// var coinValue = Math.floor(Math.random() * 2) + 1;

// if (coinValue === 2) {
//     document.write(coinValue + "<br>random coin value: Heads");
// } else {
//     document.write(coinValue + "<br>random coin value: Tails");
// }



// 6

// var randomNumber = Math.floor(Math.random() * 100) + 1;
// document.write("random number between 1 and 100: " + randomNumber);



// 7

// var userInput = prompt("Enter your weight in kilograms");
// var weight = parseFloat(userInput);

// document.write("The weight of user is " + weight + " kilograms");


// 8

// var secretNumber = Math.floor(Math.random() * 10) + 1;
// var userGuess = Number(prompt("Enter a number between 1 and 10"));

// if (userGuess === secretNumber) {
//     alert("Congratulations! You guessed the secret number.");
// } else {
//     alert("Try again!");
// }


// FUNCTIONS, SWITCH
// STATEMENTS, WHILE… DOWHILE LOOPS 

// 1


// function power(a, b) {
//     let result = 1;

//     for (let i = 0; i < b; i++) {
//         result *= a;
//     }

//     console.log(result);
// }


// console.log(power(2, 3));


// 2

// function isLeapYear(year) {
//     if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//         console.log( true);
//     } else {
//         console.log( false);
//     }
// }

// let year = 2024;
// console.log(isLeapYear(year) ? "Leap Year" : "Not a Leap Year");


// 3

// function calculateS(a, b, c) {
//     console.log((a + b + c) / 2);
// }

// function triangleArea(a, b, c) {
//     let s = calculateS(a, b, c);
//     let area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
//     console.log( area);
// }


// console.log(triangleArea(3, 4, 5));


// 4

// function average(m1, m2, m3) {
//     return (m1 + m2 + m3) / 3;
// }

// function percentage(m1, m2, m3) {
//     let total = m1 + m2 + m3;
//      console.log((total / 300) * 100) ;
// }

// function mainFunction(m1, m2, m3) {
//     let avg = average(m1, m2, m3);
//     let perc = percentage(m1, m2, m3);

//     console.log("Average:", avg);
//     console.log("Percentage:", perc + "%");
// }


// mainFunction(80, 75, 90);



// 5

// function customIndexOf(str, char) {
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === char) {
//             return i;
//         }
//     }
//     return -1;
// }

// console.log(customIndexOf("hello", "e")); 
// console.log(customIndexOf("hello", "z")); 


// 6

// function removeVowels(sentence) {
//   if (sentence.length > 25) {
//     return "Error: Sentence is too long.";
//   }

//   return sentence.replace(/[aeiou]/gi, "");
// }

// console.log(removeVowels("Hello World")); 


// // 7
// function countConsecutiveVowels(text) {
//     let count = 0;
//     let vowels = "aeiouAEIOU";

//     for (let i = 0; i < text.length - 1; i++) {
//         let pair = text[i] + text[i + 1];

//         switch (true) {
//             case vowels.includes(text[i]) && vowels.includes(text[i + 1]):
//                 count++;
//                 break;
//         }
//     }

//     return count;
// }


// let sentence = "Pleases read this application and give me gratuity";
// console.log(countConsecutiveVowels(sentence)); 


// 8

// function toMeters(km) {
//     return km * 1000;
// }

// function toFeet(km) {
//     return km * 3280.84;
// }

// function toInches(km) {
//     return km * 39370.1;
// }

// function toCentimeters(km) {
//     return km * 100000;
// }

// let km = parseFloat(prompt("Enter distance in kilometers:"));

// console.log("Meters:", toMeters(km));
// console.log("Feet:", toFeet(km));
// console.log("Inches:", toInches(km));
// console.log("Centimeters:", toCentimeters(km));


// 9

// function calculateOvertimePay(hoursWorked) {
//     const ratePerHour = 12;
//     let overtimeHours = 0;

//     if (hoursWorked > 40) {
//         overtimeHours = hoursWorked - 40;
//     }

//     return overtimeHours * ratePerHour;
// }


// let hours = parseInt(prompt("Enter total hours worked:"));


// console.log("Overtime Pay: Rs.", calculateOvertimePay(hours));


// 10

// function calculateNotes(amount) {
//     let notes100 = Math.floor(amount / 100);
//     amount %= 100;

//     let notes50 = Math.floor(amount / 50);
//     amount %= 50;

//     let notes10 = Math.floor(amount / 10);

//     return {
//         notes100,
//         notes50,
//         notes10
//     };
// }

// let amount = parseInt(prompt("Enter amount (in rupees):"));

// let result = calculateNotes(amount);

// console.log("100s:", result.notes100);
// console.log("50s:", result.notes50);
// console.log("10s:", result.notes10);



// date method


// 1

// let rightnow = new Date

// console.log(rightnow)

// 2

// const months = ["January", "February", "March", "April", "May", "June",
//     "July", "August", "September", "October", "November", "December"];
// const d = new Date();
// const currentMonth = months[d.getMonth()];
// alert("Current month: " + currentMonth);

// 3

// const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// const d = new Date();
// const currentDay = days[d.getDay()];
// alert("Today is " + currentDay);

// 4

// const d = new Date();
// const dayIndex = d.getDay(); // 0 is Sunday, 6 is Saturday

// if (dayIndex === 0 || dayIndex === 6) {
//     alert("It's Fun day");
// }

// 5

// const d = new Date();
// const date = d.getDate();

// if (date < 16) {
//     alert("First fifteen days of the month");
// } else {
//     alert("Last days of the month");
// }

// 6

// currentDate = new Date(); 

// let elapsedMilliseconds = currentDate.getTime();
// let elapsedMinutes = elapsedMilliseconds / (1000 * 60);

// console.log("Current Date: " + currentDate);
// console.log("Elapsed milliseconds since January 1, 1970: " + elapsedMilliseconds);
// console.log("Elapsed minutes since January 1, 1970: " + elapsedMinutes);



// 7


// let d = new Date();
// let hours = d.getHours();

// if (hours < 12) {
//     alert("Its AM");
// } else {
//     alert("its PM");
// }

// 8



// let laterDate = new Date(2020, 11, 31);
// console.log("Later date: " + laterDate);


// 9

// let today = new Date();
// let ramadanDate = new Date("June 18, 2015");

// let diffInMs = today - ramadanDate;
// let daysPassed = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

// alert(daysPassed + " days have passed since 1st Ramadan, 2015");

// 10

// let referenceDate = new Date(); 
// let startOf2015 = new Date("January 1, 2015");

// let diffInSeconds = Math.floor((referenceDate - startOf2015) / 1000);

// document.write("On reference date " + referenceDate + ", <br>");
// document.write(diffInSeconds + " seconds had passed since beginning of 2015");


// 11

// let currentDate = new Date();
// document.write("Current date: " + currentDate + "<br>");
// let currentHours = currentDate.getHours();
// currentDate.setHours(currentHours + 1);
// document.write("1 hour ahead, it will be: " + currentDate);


// 12

// let today = new Date();
// let hundredYearsBack = new Date();
// hundredYearsBack.setFullYear(today.getFullYear() - 100);
// alert("Current date: " + today + "\n100 years back, it was " + hundredYearsBack);

// 13

// let age = prompt("Please enter your age:");
// let currentYear = new Date().getFullYear();
// let birthYear = currentYear - age;

// document.write("Your age is " + age + "<br>");
// document.write("Your birth year is " + birthYear);

// 14


let customerName = "ABC Customer";
let month = "February";
let numberOfUnits = 410;
let chargesPerUnit = 16;
let latePaymentSurcharge = 350;

let netAmountPayable = numberOfUnits * chargesPerUnit;
let grossAmountPayable = netAmountPayable + latePaymentSurcharge;

document.write("<h1>K-Electric Bill</h1>");
document.write("Customer Name: <b>" + customerName + "</b><br>");
document.write("Month: <b>" + month + "</b><br>");
document.write("Number of units: <b>" + numberOfUnits + "</b><br>");
document.write("Charges per unit: <b>" + chargesPerUnit.toFixed(2) + "</b><br><br>");

document.write("Net Amount Payable (within Due Date): <b>" + netAmountPayable.toFixed(2) + "</b><br>");
document.write("Late payment surcharge: <b>" + latePaymentSurcharge.toFixed(2) + "</b><br>");
document.write("Gross Amount Payable (after Due Date): <b>" + grossAmountPayable.toFixed(2) + "</b>");