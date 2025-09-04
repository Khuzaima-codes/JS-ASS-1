// Chapter 1

// Q1
alert("Thanks for visiting my web page");

// Q2
// alert("Error! please enter a valid password");

// Q3
// alert("Welcome to JS Land... \n Happy Coding!");

// Q4
// alert("Welcome to JS Land...");
// alert("Happy Coding!");

// Q5
console.log("Hello... I can run JS through my web browser's console");

// Q6

// use 1: greeting
// alert("welcome to our web");

// use 2: wrong password
// alert("please enter a valid password");

// Q7
// d

// Chapter 2

// Q1
var username;

// Q2
var myName = "Khuzaima Khurram";

// Q3: a)
var message;

// b)
message = "Hello World";

// c)
// alert(message);

// Q4
var studentName = "jhone doe";
var studentAge = "15 years old";
var studentCourse = "certified mobile application development";
// alert(studentName);
// alert(studentAge);
// alert(studentCourse);

// Q5
var food = "PIZZA \n PIZZ \n PIZ \n PI \n P";
alert(food);

// Q6
var email = "example@example.com";
// alert("my email address is", email);

// Q7
var book = "A smarter way to learn JavaScript";
var withBook = "I am trying to learn from the Book";
// alert(book , withBook);

// Q8
// document.write("Yah! I can write HTML content through JavaScript");

// Q9
var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
// alert(design);

// Chapter 3

// Q1
var age = 14;
// alert("I am", age , "years old");

// Q2
var visitedNo = 8;
// alert("you have visited this site", visitedNo , "times");

// Q3
var birthYear = 2012;
var line1 = "My birth year is";
var line2 = "data type of my declared variable is number";
// document.write(line1, birthYear, "\n", line2);

// Q4
var visitor = "John Doe";
var productTitle = "T-shirt";
var productQuantity = 5;

// document.write(visitor , productQuantity , productTitle + "(s)", "on XYZ Clothing store");

// Chapter 4

// Q1
var a = "Hello",
  b = "Hi",
  c = "welcome";

// Q2 : illegal variables

// var ?fname;
// var 333Fname;
// var my-Fname;
// var my Fname;

// legal
// var fName;
// var fName33;
// var $Kh;
// var _myName;
// var newName, oldName;

// Q3 a)
var heading = "Rules for naming JS variables";
// document.write(heading);

// b)
// document.write("Variable names can only contain, numbers, $ and _ . For example $my_1stVariable");
// c)
// document.write("Variables must begin with a letter, $ or _ For example $name, _name or name");
// d)
// document.write("Variable names are case sensitive");
// e)
// document.write("Variable names should not be JS keywords");

// Chapter 5

// Q1
var num1 = 3;
var num2 = 5;
var addNum = num1 + num2;

// document.write(" Sum of " , num1 ," and ", num2 ," is " , addNum);

// Q2
var subtNum = num1 - num2;
// document.write(" Subtraction of " , num1 ," and ", num2 ," is " , subtNum);

var multNum = num1 * num2;
// document.write(" Multiplication of " , num1 ," and ", num2 ," is " , multNum);

var divideNum = num1 / num2;
// document.write(" Division of " , num1 ," and ", num2 ," is " , divideNum);

var modNum = num1 % num2;
// document.write(" Modulas of " , num1 ," and ", num2 ," is " , modNum);

// Q3
// a)
var mathExp;
// b
// document.write("Value after variable declaration is ", mathExp);

// c
mathExp = 5;
// d
// document.write(" Initial value: ", mathExp);

// e
mathExp++;
// f
// document.write(" Value after increament is: ", mathExp);

// g
var newMathExp = mathExp + 7;
// h
// document.write(" Value after addition is: ", newMathExp);

// i
newMathExp--;
// j
// document.write(" Value after decreament is: ", newMathExp);

// k
var remainder = newMathExp % 3;
// l
// document.write(" The remainder is: ", remainder);

// Q4
var costOfTicket = 600;
var ticketBuy = 5;
var totalCost = costOfTicket * ticketBuy;
// document.write("Total cost of buy ", ticketBuy, " tickets to a movie is ", totalCost + "PKR");

// Q5
var mult_num1 = 4;
var mult_num2 = 0;
// document.write(
//   mult_num1,
//   " x ",
//   ++mult_num2,
//   " = ",
//   mult_num1 * mult_num2,
//   " "
// );
// document.write(
//   mult_num1,
//   " x ",
//   ++mult_num2,
//   " = ",
//   mult_num1 * mult_num2,
//   " "
// );
// document.write(
//   mult_num1,
//   " x ",
//   ++mult_num2,
//   " = ",
//   mult_num1 * mult_num2,
//   " "
// );
// document.write(
//   mult_num1,
//   " x ",
//   ++mult_num2,
//   " = ",
//   mult_num1 * mult_num2,
//   " "
// );
// document.write(
//   mult_num1,
//   " x ",
//   ++mult_num2,
//   " = ",
//   mult_num1 * mult_num2,
//   " "
// );
// document.write(
//   mult_num1,
//   " x ",
//   ++mult_num2,
//   " = ",
//   mult_num1 * mult_num2,
//   " "
// );
// document.write(
//   mult_num1,
//   " x ",
//   ++mult_num2,
//   " = ",
//   mult_num1 * mult_num2,
//   " "
// );
// document.write(
//   mult_num1,
//   " x ",
//   ++mult_num2,
//   " = ",
//   mult_num1 * mult_num2,
//   " "
// );
// document.write(
//   mult_num1,
//   " x ",
//   ++mult_num2,
//   " = ",
//   mult_num1 * mult_num2,
//   " "
// );
// document.write(
//   mult_num1,
//   " x ",
//   ++mult_num2,
//   " = ",
//   mult_num1 * mult_num2,
//   " "
// );

// Q6
var celsius = 25;

var fahrenheit = (celsius * 9) / 5 + 32;
// document.write(celsius + "°C is " + fahrenheit + "°F");

var fahrenheitTemp = 77;

var celsiusTemp = ((fahrenheitTemp - 32) * 5) / 9;
// document.write(fahrenheitTemp + "°F is " + celsiusTemp + "°C");

// Q7
// a.
var priceItem1 = 650;

// b.
var priceItem2 = 100;

// c.
var quantityItem1 = 3;

// d.
var quantityItem2 = 7;

// e.
var shippingCharges = 100;

// Calculate total cost
var totalCost =
  priceItem1 * quantityItem1 + priceItem2 * quantityItem2 + shippingCharges;

// Display the receipt
// document.write("Price of item 1 is " + priceItem1);
// document.write("Quantity of item 1 is " + quantityItem1);
// document.write("Price of item 2 is " + priceItem2);
// document.write("Quantity of item 2 is " + quantityItem2);
// document.write("Shipping Charges " + shippingCharges);
// document.write("Total cost of your order is " + totalCost);

// Q8
var totalMarks = 980;
var marksObtained = 804;

// Compute percentage
var percentage = (marksObtained / totalMarks) * 100;
// document.write("total marks: ", totalMarks);
// document.write("obtained marks: ", marksObtained);
// document.write("percentage: ", percentage + "%");

// Q9
// Currency amounts
var usd = 10;
var riyal = 25;

// Conversion in one expression
var totalPKR = usd * 104.8 + riyal * 28;

// document.write("total currency in PKR: " + totalPKR);

// Q10

// Initialize variable
var number = 5;

// Perform all operations in one expression
var result = ((number + 5) * 10) / 2;

// Output
// document.write("Initial number: " + number + "<br>");
// document.write("Result after ((number + 5) * 10) / 2 = " + result + "<br><br>");

// Q11
var currentYear = 2025;

// b. Store birth year
var birthYear = 2005;

// c. Calculate possible ages
var age1 = currentYear - birthYear;
var age2 = age1 - 1;

// Output with document.write
// document.write("Current Year: " + currentYear + "<br>");
// document.write("Birth Year: " + birthYear + "<br>");
// document.write("They are either " + age1 + " or " + age2 + " years old.");

// Q12
// a
var radius = 20;
var pi = 3.142;

// b. Calculate circumference
var circumference = 2 * pi * radius;

// c. Calculate area
var area = pi * radius * radius;

// Output results
// document.write("Radius of circle: " + radius + "<br>");
// document.write("The circumference is " + circumference + "<br>");
// document.write("The area is " + area);

// Q13
// a. Favorite snack
var favoriteSnack = "Chocolate Chip Cookies";

// b. Current age
var currentAge = 20;

// c. Maximum age
var maxAge = 80;

// d. Estimated amount per day
var perDay = 3;

// e. Calculate total for lifetime
var totalNeeded = (maxAge - currentAge) * 365 * perDay;

// Output
// document.write("Favorite Snack: " + favoriteSnack + "<br>");
// document.write("Current Age: " + currentAge + "<br>");
// document.write("Estimated Maximum Age: " + maxAge + "<br>");
// document.write("Amount of snacks per day: " + perDay + "<br>");
// document.write(
//   "You will need " +
//     totalNeeded +
//     " " +
//     favoriteSnack +
//     " to last you until the ripe old age of " +
//     maxAge +
//     "."
// );
