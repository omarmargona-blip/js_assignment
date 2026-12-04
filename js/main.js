// 1. Personalized Greeting
// var n = prompt("what's your name?")
// var age= prompt("how old are you?")
// console.log("Hello " + n + " You are " + age + " years old and you were born around " + (2026-age));
// =======================================================================
// 2. Currency Converter
// var egp = prompt("How much money do you wnat convert?")
// console.log(egp +" EGP = " +"$"+(egp/47.22)+" USD, " +"€"+(egp/54.35) +"EUR, "+"£"+(egp/61.95) +"GBP" );
// =======================================================================
// 3. Even or Odd Checker
// var n = prompt("Enter a number")
// if(n % 2 == 0){
//     console.log(n + " is an even number");
// }else{
//     console.log(n + "is an odd number");

// }
// =======================================================================
// 4. Time of Day Greeting
// var num = prompt("Enter a num between 0 and 23")
// if( 0 <= num && num <= 11){
//     console.log("Good morning!");

// }else if( 12 <= num && num <= 17){
//     console.log("Good afternoon!");

// }else if( 18 <= num && num <= 23){
//     console.log("Good evening!");

// }else{
//     console.log("Invalid value");

// }
// =======================================================================
// 5. Average Score Calculator
// var Score1 = Number(prompt("Enter your 1st sub score:"))
// var Score2 = Number(prompt("Enter your 2nd sub score:"))
// var Score3 = Number(prompt("Enter your 3rd sub score:"))
// var avg = (Score1 + Score2 + Score3)/3
// if(avg >= 50){
// console.log("Average: " + avg + ", Status: Pass");
// }else{
// console.log("Average: " + avg + ", Status: Fail");

// }
// =======================================================================
// 6. Simple Calculator
// var num1 = Number(prompt("Enter first num:"))
// var num2 = Number(prompt("Enter sec num:"))
// var op = prompt("choose one operator +,-,/,*")
// if(op == "+"){
//     console.log(num1+ " + " +num2 + " = " + (num1+num2));

// }else if(op == "-"){
//     console.log(num1+ " - " +num2 + " = " + (num1-num2));

// }else if(op == "*"){
//     console.log(num1+ " * " +num2 + " = " + (num1*num2));

// }else if(op == "/"){
//     console.log(num1+ " / " +num2 + " = " + (num1/num2));

// }else{
//     console.log("Invalid Value");

// }
// =======================================================================
// 7. Multiplication Table
// var n = Number(prompt("Enter a num: "))
// for(var i = 1 ; i<=10 ; i++){
//     console.log(n + " x " + i + " = " + i*n)
// }
// =======================================================================
//8. Even Numbers Printer
// for(var i = 2 ; i<=10 ; i+=2){
//     console.log(i)
// }
// =======================================================================
// 9. Factorial Calculator
// var counter = 1
// for(var i = 5 ; i>0 ; i--){
//         counter =  counter*i
// }
// console.log(counter);
// =======================================================================
// 10. Smallest Integer Finder
// var n = 1
// while(n*n <= 50){
//     n++
// }
// console.log(n);
// =======================================================================
// 11. Value Swapper
// var num1 = Number(prompt("Enter Num1"))
// var num2 = Number(prompt("Enter Num2"))
// console.log("After swapping:  Num1 =" + num2 + "   Num2 = "+ num1 );
// =======================================================================
// 12. Movie Access Checker
// var age = Number(prompt("Enter your age:"))
// var ticket = prompt("Do you have a ticket? (yes/no)")
// var hasTicket = ticket.toLowerCase()
// if (age >= 18 || hasTicket) {
//     console.log("Access granted: true");
// } else {
//     console.log("Access granted: false");
// }
// =======================================================================
// 13. Largest Number Finder
// var n1 = Number(prompt("Enter n1"))
// var n2 = Number(prompt("Enter n2"))
// var n3 = Number(prompt("Enter n3"))
// if(n1 >= n2){
//     if(n1>n3){
//         console.log("Largest number is: " + n1)
//     }else{
//         console.log("Largest number is: " + n3)
//     }
// }else if(n2 >= n1 ){
//     if(n2>n3){
//         console.log("Largest number is: " + n2);
//     }else{
//         console.log("Largest number is: " + n3);
//     }
// }else{
//     console.log("all of 'em are equal");

// }
// =======================================================================
// 14. Salary Calculator
// var hours = Number(prompt("Enter hours worked:"))
// var rate = Number(prompt("Enter hourly rate:"))
// var regularPay = 0
// var overtimePay = 0
// if (hours > 40) {
//     regularPay = 40 * rate
//     var overtimeHours = hours - 40
//     overtimePay = overtimeHours * (rate * 1.5)
// } else {
//     regularPay = hours * rate
//     overtimePay = 0
// }
// var totalPay = regularPay + overtimePay
// console.log("Regular: $" + regularPay + ", Overtime: $" + overtimePay + ", Total: $" + totalPay);
// =======================================================================
// 15. BMI Calculator
// var weight = Number(prompt("Enter weight in kg:"))
// var height = Number(prompt("Enter height in meters:"))
// var bmi = weight / (height * height)
// var formattedBMI = bmi.toFixed(2)
// var category = ""
// if (bmi < 18.5) {
//     category = "Underweight"
// } else if (bmi <= 24.9) {
//     category = "Normal weight"
// } else if (bmi <= 29.9) {
//     category = "Overweight"
// } else {
//     category = "Obese"
// }
// console.log("BMI: " + formattedBMI + " - " + category);
// =======================================================================
// 16. Shopping Cart Total
// var amount = Number(prompt("Enter purchase amount:"))
// var tax = amount * 0.10
// var discount = 0
// if (amount > 100) {
//   discount = amount * 0.05
// }
// var finalPrice = amount + tax - discount
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
// =======================================================================
// 17. ATM Simulator
// var balance = 500; 
// var operation = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");
// switch (operation) {
//     case "1":
//         console.log("Your balance is: $" + balance);
//         break
//     case "2":
//         var amount = Number(prompt("Enter amount to withdraw:"));
//         balance = balance - amount
//         console.log("Withdrew $" + amount + ". New balance: $" + balance);
//         break
//     case "3":
//         var amount = Number(prompt("Enter amount to deposit:"));
//         balance = balance + amount
//         console.log("Deposited $" + amount + ". New balance: $" + balance);
//         break;
//     default:
//         console.log("Invalid operation");
// }
// =======================================================================
// 18. FizzBuzz
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//         console.log("Fizz");
//     } else if (i % 5 === 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }
// =======================================================================
// 19. Star Pattern Printer
// var rows = Number(prompt("Enter number of rows:"))
// for (var i = 1; i <= rows; i++) {
//     var pattern = ""
//     for (var j = 1; j <= i; j++) {
//         pattern = pattern + "*"
//     }
//     console.log(pattern);
// }
// =======================================================================
// 20. Sum of Digits
// var num = prompt("Enter a number:")
// var sum = 0
// for (var i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i])
// }
// console.log("Sum of digits: " + sum);










