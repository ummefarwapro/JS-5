// // 26-30 CHAPTERS

// // Question 1
// Write a program that takes a positive integer from user & display the 
// following in your browser.
// a. number
// b. round off value of the number
// c. floor value of the number
// d. ceil value of the number

// a.
// var number = +prompt("Enter Your Positive Value:")
// document.write("number: " + number);

// b.
// var number = +prompt("Enter Your Positive Value:")
// var roundOff = Math.round(number)
// document.write("Round off value: " + roundOff);

// c.
// var number = +prompt("Enter Your Positive Value:")
// var floor = Math.floor(number)
// document.write("Round off value: " + floor);

// d.
// var number = +prompt("Enter Your Positive Value:")
// var ceil = Math.ceil(number)
// document.write("Round off value: " + ceil);

// ----------------------------------------------------------------------------------------

// Question 2
// Write a program that takes a negative floating point number from user
//  & display the following in your browser.
// a. number
// b. round off value of the number
// c. floor value of the number
// d. ceil value of the number 

// a.
// var number = +prompt("Enter Your negative Value:")
// document.write("number: " + number);

// b.
// var number = +prompt("Enter Your Negative Value:")
// var roundOff = Math.round(number)
// document.write("Round off value: " + roundOff);

// c.
// var number = +prompt("Enter Your Negative Value:")
// var floor = Math.floor(number)
// document.write("Round off value: " + floor);

// d.
// var number = +prompt("Enter Your Negative Value:")
// var ceil = Math.ceil(number)
// document.write("Round off value: " + ceil);

// ----------------------------------------------------------------------------------------

// Question 3
// Write a program that displays the absolute value of a number.
// E.g. absolute value of -4 is 4 & absolute value of 5 is 5. 

// var num = +prompt("Enter a Number:")
// document.write("The absolute value of " + num + " is " + Math.abs(num))

// -----------------------------------------------------------------------------------------

// Question 4
// Write a program that simulates a dice using random() method of JS Math class.
//  Display the value of dice in your browser. 

// var dice = +prompt("Enter Your Number:")
// var random = Math.floor(Math.random() * 6 ) + 1 
// document.write("Random dice value: " + random)

// -------------------------------------------------------------------------------------------

// Question 5
// Write a program that simulates a coin toss using random() method of JS Math class. 
// Display the value of coin in your browser.

// var coin = Math.floor(Math.random() * 2) + 1;

// if (coin <= 1 ) {
//         document.write( coin + "random coin value: Head" + "<br>")
// } else {
//     document.write(coin +"random coin value: Tails")
// }

// -------------------------------------------------------------------------------------------

// Question 6
// Write a program that shows a random number between 1 and 100 in your browser.

// var random = Math.floor(Math.random() * 100 ) + 1
// document.write(random)

// -------------------------------------------------------------------------------------------

// Question 7
// Write a program that asks the user about his weight. Parse the user input and display 
// his weight in your browser.
// Possible user inputs can be:
// a. 50
// b. 50kgs
// c. 50.2kgs
// d. 50.2kilograms 

// var weight = prompt("Enter your weight..")
// var parseWeight = parseFloat(weight)
// document.write("Your weight is " + parseWeight + "kg")

// -------------------------------------------------------------------------------------------

// Question 8
// Write a program that stores a random secret number from 1 to 10 in a variable. 
// Ask the user to input a number between 1 and 10. If the user input equals the secret
//  number, congratulate the user.

// var user = +prompt("Enter a number between 1 to 10:")
// var secretNumber = Math.floor(Math.random() * 10) + 1
// if (user === secretNumber) {
//     document.write("Congratulations!")
// }else{
//     document.write("Try Again!")
// }

// 26-30  CHAPTER COMPLETE

// --------------------------------------------------------------------------------------------

// 31-34 CHAPTER


// Question no 1
// Write a program that displays current date and time in your browser.
// var currentDate = new Date()
// document.write(currentDate)

// ------------------------------------------------------------------------------------------

// question no 2
// Write a program that alerts the current month in words. For example December.
// var date = new Date();
// var month = date.toLocaleString("default", { month: "long" });
// alert( "Current month: " + month);

// ------------------------------------------------------------------------------------------

// Question no 3
// Write a program that alerts the first 3 letters of the current day.// 
// For example, if today is Sunday then alert will show Sun.
// var date = new Date ()
// var day = date.toLocaleString("default", { weekday: "long" });
// alert("Today is " + day.slice(0,3));

// -------------------------------------------------------------------------------------------

// 4. Write a program that displays a message “It’s Fun day” if it’s Saturday or Sunday today.
// var weekend = new Date ()
// var today = weekend.getDay()
// if (today === 0 || today === 6) {
//     document.write("It's Fun Day..")
// }else{
//     document.write("It's not a Fun Day..")
// }

// ------------------------------------------------------------------------------------------

// 5. Write a program that shows the message “First fifteen days of the month” if 
// the date is less than 16th of the month else shows “Last days of the month”.
// var date = new Date ()
// var month = date.getDate()
// if (month <= 16) {
//     document.write("First fifteen days of the month")
// }else{
//     document.write("Last days of the month")
// }

// ------------------------------------------------------------------------------------------

// 6. Write a program that determines the minutes since midnight, Jan. 1, 1970 
// and assigns it to a variable that hasn't been declared beforehand. Use any variable 
// you like to represent the Date object.
// var currentDate = new Date ("December 5, 2015")
// var past = new Date ("January 1, 1970")
// var miliSeconds = currentDate.getTime() - past.getTime()
// var minutes = miliSeconds / ( 1000 * 60)
// document.write("Current Date: " + currentDate +"<br>")
// document.write("Elapsed milliseconds since January 1, 1970: " + miliSeconds +"<br>")
// document.write("Elapsed minutes since January 1, 1970: " + minutes +"<br>")

// -------------------------------------------------------------------------------------------

// 7. Write a program that tests whether it's before noon and alert “Its AM” else “its PM”.
// var date = new Date()
// var time = date.getHours()
// if (time < 12) {
// alert("It's AM")
// }else {
//     alert("It's PM")
// }

// --------------------------------------------------------------------------------------------

// 8. Write a program that creates a Date object for the last day of the last
//  month of 2020 and assigns it to variable named laterDate.
// var laterDate = new Date("December,31 2020")
// document.write( "Last Date: " + laterDate)

// -------------------------------------------------------------------------------------------

// 9. Create a date object of the starting date of this Ramadan and alert the
//  number of days past since 1st Ramadan?
//  Note: 1st Ramadan was on June 18, 2015.
// var firstRamdan = new Date("June 18, 2015")
// var today = new Date()
// var passDays = Math.floor((today-firstRamdan) / (1000 * 60 * 60 * 24))
// alert(passDays + " days have passed since 1st Ramadan, 2015.")

// --------------------------------------------------------------------------------------------

// 10. Write a program that displays in your browser the seconds that elapsed 
// between the reference date and the beginning of 2015.
// var referenceDate = new Date("December 5, 2015")
// var start = new Date("January 1, 2015")
// var passSeconds = Math.floor((referenceDate - start) / (1000 ))
// document.write("On reference Date " + referenceDate +"<br>")
// document.write(passSeconds + " second  had passed since  beginning of, 2015.")

// --------------------------------------------------------------------------------------------

// 11. Create a Date object for the current date and time. Extract the hours, reset the
//  date object an hour ahead and finally display the date object in your browser.
// var currentdate = new Date ()
// var hours = currentdate.getHours()
// currentdate.setHours(hours + 1)
// document.write ("Current date: " + new Date() +"<br>")
// document.write ("1 hours ago, it was " + currentdate)

// ------------------------------------------------------------------------------------------

// 12. Write a program that creates a date object and show the date in an alert 
// box that is reset to 100 years back?
// var date = new Date ("December 5, 2015")
// date.setFullYear(date.getFullYear() - 100)
// document.write ("Current date: " + new Date ("December 5, 2015") +"<br>")
// document.write ("100 year back, it was " + date)

// --------------------------------------------------------------------------------------------

// 13. Write a program to ask the user about his age. Calculate and show
//  his birth year in your browser.
// var age = prompt("Enter your age:");
// var currentYear = new Date().getFullYear();
// var birthYear = currentYear - age;
// document.write ("Your Age is: " + age + "<br>")
// document.write("Your birth year is: " + birthYear);

// -------------------------------------------------------------------------------------------

// 14. Write a program to generate your K-Electric bill in your browser. All the
//  amounts should be rounded off to 2 decimal places. Display the following fields:
// a. Customer Name
// b. Current Month
// c. Number of units
// d. Charges per unit
// e. Net Amount Payable (within Due Date)
// f. Late Payment Surcharge
// g. Gross Amount Payable (after Due Date)
// Where:
// Net Amount Payable (within Due Date) = Number of units × Charges per unit
// Gross Amount Payable (after Due Date) = Net Amount + Late Payment Surcharge

// var customerName = prompt("Enter customer name..")
// var month = prompt("Enter current month..")
// var Unit = prompt("Enter number of units..")
// var chargePerUnit = prompt("Enter charge per unit..")

// var netAmount = Unit * chargePerUnit
// var lateAmount = 350
// var grossAmount = netAmount + lateAmount

// document.write("<h2>K-Electric Bill</h2>");
// document.write("Customer Name: " + customerName + "<br>")
// document.write("Month: " + month + "<br>")
// document.write("Number of Units: " + Unit + "<br>")
// document.write("Charge per unit: " + chargePerUnit + "<br>" + "<br>")
// document.write("Net Amount payable (within Due Date): " + netAmount.toFixed(0) + "<br>")
// document.write("Late Payment Surcharge: " + lateAmount + "<br>");
// document.write("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(0) + "<br>");

// -------------------------------------------------------------------------------
 
// 31-34 CHAPTER COMPLETE



