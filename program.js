// console.log(5 + 5);
// console.log(5 + 5);

// // alert("This is a test alert.");
// let name = prompt("What is your name?");
// console.log("Hello, " + name + "! Welcome to the program.");

// console.log(isNaN(name));
// challange-1
// let priceofItem = 150;
// let quantity = 3;
// let total = priceofItem * quantity;
// let discount = total * (10 / 100);
// let totalldiscountedPrice = total - discount;

// console.log("totalldiscountedPrice =", totalldiscountedPrice);

// challange-2

// let userName = "";
// let password = "";

// let message = (userName && password) ? "Login successful!" : "Please enter both username and password.";

// let a = 10;
// let b = 20;
// let c = 30;
// let result =
//   a > b
//     ? "a is greater than b"
//     : b > c
//       ? "b is greater than c"
//       : "c is the greatest";
// console.log(result);

// let result2 = a > b ? (a > c ? a : c) : (b > c ? b : c);
// console.log(result2);

// let products = 2;

// if (products <= 0) {
//   console.log("There are no products in the cart.");
// } else {
//   console.log("There are " + products + " products in the cart.");
// }

// let score = 78;

// if(score >= 90 && score <= 100) {
//   console.log("Grade: A");
// } else if(score >= 80 && score < 90) {
//   console.log("Grade: B");
// } else if(score >= 70 && score < 80) {
//   console.log("Grade: C");
// } else if(score >= 60 && score < 70) {
//   console.log("Grade: D");
// } else {
//   console.log("Grade: F");
// }

// let age = 20;
// let hasID = true;

// if (age >= 18) {
//   if (hasID) {
//     console.log("You are allowed to enter the club.");
//   } else {
//     console.log("You need to show your ID to enter the club.");
//   }
// } else {
//   console.log("You are not allowed to enter the club.");
// }

// let color = "red";

// switch (color) {
//   case "red":
//     console.log("The color is red.");
//     break;
//   case "green":
//     console.log("The color is green.");
//     break;
//   case "blue":
//     console.log("The color is blue.");
//     break;
//   default:
//     console.log("The color is unknown.");
// }

// challange-3

// let carValue = 50;
// let discountValue;

// if (carValue > 100) {
//   discountValue = carValue;
//   console.log("no discount");
// } else if (carValue < 100) {
//   discountValue = cartValue - carValue * (10 / 100);
//   console.log("10% discount");
// } else {
//   discountValue = cartValue - carValue * (20 / 100);
//   console.log("20% discount");
// }

// console.log("your final value =", discountValue.toFixed(2));

// challange-4

// let subscriptionType = "standard";

// if (subscriptionType === "premium") {
//   console.log("You have a premium subscription.");
// } else if (subscriptionType === "standard") {
//   console.log("You have a standard subscription.");
// } else {
//   console.log("U have to subscribe");
// }

// challange-5

// let color = "white";

// let themecolor = prompt("Enter a theme color (light, dark, pink):");

// if (themecolor === "light") {
//   color = "white";
// } else if (themecolor === "dark") {
//   color = "black";
// } else if (themecolor === "pink") {
//   color = "pink";
// } else {
//   console.log("No color found");
// }

// if (themecolor !== "light" && themecolor !== "dark" && themecolor !== "pink") {
//   console.log("No color found");
// } else {
//   console.log(
//     `Your selected theme color is: ${themecolor}, and the corresponding color is: ${color}`,
//   );
// }

// challange-6

// let num1 = Number(prompt("Enter the first number:"));
// let num2 = Number(prompt("Enter the second number:"));
// let num3 = Number(prompt("Enter the third number:"));

// if (num1 < num2 && num1 < num3) {
//   console.log(`The smallest number is: ${num1}`);
// } else if (num2 < num1 && num2 < num3) {
//   console.log(`The smallest number is: ${num2}`);
// } else {
//   console.log(`The smallest number is: ${num3}`);
// }

// challange-5

// let userRole = "admin";

// switch (userRole) {
//   case "admin":
//     console.log("You have full access to the system.");
//     break;
//   case "editor":
//     console.log("You have editor access to the system.");
//     break;
//   case "viewer":
//     console.log("You have viewer access to the system.");
//     break;
//   default:
//     console.log("You have no access to the system.");
// }

// challange-6

// let num = 23;

// if (num % 3 === 0 && num % 5 === 0) {
//   console.log("fizz");
// } else if (num % 5 === 0) {
//   console.log("buzz");
// } else if (num % 3 === 0) {
//   console.log("fizzbuzz");
// } else {
//   console.log("neither divisible by 3 or 5");
// }

// challange-7

// let num1 = 23;
// let num2 = 45;
// let operator = "+";

// switch (operator) {
//   case "+":
//     console.log(`${num1} ${operator} ${num2} = ${num1 + num2}`);
//     break;
//   case "-":
//     console.log(`${num1} ${operator} ${num2} = ${num1 - num2}`);
//     break;
//   case "*":
//     console.log(`${num1} ${operator} ${num2} = ${num1 * num2}`);
//     break;
//   case "/":
//     console.log(`${num1} ${operator} ${num2} = ${num1 / num2}`);
//     break;
// }

// challange-8

// let totalBalance = 1000;
// let userChoice = Number(
//   prompt(
//     "Enter your choice [1. Check Balance, 2. Deposit, 3. Withdraw 4. Exit]:",
//   ),
// );

// if (userChoice === 1) {
//   console.log(`Your current balance is: $${totalBalance}`);
// } else if (userChoice === 2) {
//   let depositAmount = Number(prompt("Enter the amount to deposit:"));
//   if (depositAmount > 0) {
//     totalBalance += depositAmount;
//     console.log(`Deposit successful! Your new balance is: $${totalBalance}`);
//   } else {
//     console.log("Invalid deposit amount. Please enter a positive number.");
//   }
// } else if (userChoice === 3) {
//   let withdrawAmount = Number(prompt("Enter the amount to withdraw:"));
//   if (withdrawAmount > 0 && withdrawAmount <= totalBalance) {
//     totalBalance -= withdrawAmount;
//     console.log(`Withdrawal successful! Your new balance is: $${totalBalance}`);
//   } else {
//     console.log(
//       "Invalid withdrawal amount. Please enter a positive number less than or equal to your balance.",
//     );
//   }
// } else if (userChoice === 4) {
//   console.log("Thank you for using our banking system. Goodbye!");
// }

// loops

// for (let i = 1; i <= 5; i++) {
//   console.log("Iteration number: " + i);
// }

// let i=1;
// while (i <= 5) {
//   console.log("Iteration number: " + i);
//   i++;
// }

// let i = 1;
// do {
//   console.log("Iteration number: " + i);
//   i++;
// } while (i <= 5);

// this is for of loop
// let str = "Hello, World!";
// for (let item of str) {
//   console.log(item);
// }

// ata avabe o kora jay
// for (let i = 0; i < str.length; i++) {
//   console.log(str[i]);
// }

// challange-9

// print all even numbers from 1 to 100 using a for loop.

// for (let i = 1; i <= 100; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// calculate how many vowels and consonants are in a given string using for of loop

// let string = "Hello World";

// let vowelCount = 0;
// let consonantCount = 0;

// for (let item of string) {
//   if (
//     item === "a" ||
//     item === "e" ||
//     item === "i" ||
//     item === "o" ||
//     item === "u" ||
//     item === "A" ||
//     item === "E" ||
//     item === "I" ||
//     item === "O" ||
//     item === "U"
//   ) {
//     vowelCount++;
//   } else if (item === " ") {
//     console.log("space found");
//   } else {
//     consonantCount++;
//   }
// }
// console.log(`Vowels: ${vowelCount}`);
// console.log(`Consonants: ${consonantCount}`);

// challange -10

// calculate sum of first "n" numbers
// const n = prompt("Enter a number:");
// let sum = 0;
// for (let i = 1; i <= n; i++) {
//   sum += i;
//   console.log("sum =", sum);
// }

//
// challange-11

// calculate the sum of numbers m to n
// let m = Number(prompt("Enter the starting number (m):"));
// let n = Number(prompt("Enter the ending number (n):"));

// let sum = 0;
// for (let i = m; i <= n; i++) {
//   sum += i;
//   console.log("sum =", sum);
// }

// find odd and even numbers from 1 to n

// let n = Number(prompt("Enter a number:"));

// for (let i = 1; i <= n; i++) {
//   if (i % 2 !== 0) {
//     console.log(i + " is odd");
//   } else {
//     console.log(i + " is even");
//   }
// }

//  challange-12
// print all odd numbers 0 to n

// let n = Number(prompt("Enter a number:"));

// for (let i = 0; i <= n; i++) {
//   if (i % 2 !== 0) {
//     console.log(i);
//   }
// }

// challange-13

// let computerNumber = 6;
// let guessNumber = Number(prompt("Enter a number:"));
// if(isNaN(guessNumber)){
//     console.log("Please enter a valid number");
// }else if (guessNumber === computerNumber) {
//   console.log("You won!");
// } else {
//   console.log("You lost!");
// }

// challange-14

// let computerNumber = 6;
// let guess = null;

// guess = Number(prompt("Enter correct number:"));

// while (guess !== computerNumber) {
//   if (isNaN(guess)) {
//     alert("Please enter a valid number");
//   } else if (guess < computerNumber) {
//     alert("Too low! Try again.");
//   } else if (guess > computerNumber) {
//     alert("Too high! Try again.");
//   } else {
//     alert("Congratulations! You guessed the correct number.");
//   }
// }

// challange-15

// let password = "alpha";
// let nofAttempts = 0;
// let usePassword = null;

// while (usePassword !== password && nofAttempts < 3) {
//   usePassword = prompt("Enter the password:");
//   nofAttempts++;

//   if (usePassword === password) {
//     console.log("Access granted!");
//   } else if (nofAttempts >= 3) {
//     alert("attempt is over");
//   } else {
//     console.log("Access denied!");
//   }
// }

// challange -16

// find the factorial of n
// let n = Number(prompt("Enter a number:"));
// let factorial = 1;
// for (let i = 1; i <= n; i++) {
//   factorial *= i;
// }
// console.log(`Factorial of ${n} is ${factorial}`);

// challange-17

// let n = 5;

// for (let i = 1; i <= n; i++) {
//   let str = "";
//   for (let j = 1; j <= i; j++) {
//     str += j;
//   }
//   console.log(str);
// }

// challange-18
// game

// let playagain = "yes";

// while (playagain === "yes") {
//   alert("you wake up in the dark forest!");
//   let userChoice = prompt(
//     "Do you want to go left or right? (Type 'left' or 'right')",
//   );

//   if (userChoice === "left") {
//     alert("You see something shiny in the mud.");
//     userChoice = prompt("Do you pick it up? (Type 'yes' or 'no')");
//     if (userChoice === "yes") {
//       alert("You win!");
//     } else {
//       alert("You lose!");
//     }
//   } else if (userChoice === "right") {
//     alert("do you enter the cave? (Type 'yes' or 'no')");
//     userChoice = prompt("Do you enter the cave? (Type 'yes' or 'no')");
//     if (userChoice === "yes") {
//       alert("You win!");
//     } else {
//       alert("You lose!");
//     }
//   }

//   userChoice = prompt("Do you want to play again? (Type 'yes' or 'no')");

//   if (userChoice === "no") {
//     playagain = "no";
//     alert("Thanks for playing!");
//   }
// }

// function calculateSum(m, n) {
//   let sum = 0;
//   for (let i = m; i <= n; i++) {
//     sum += i;
//     console.log("sum =", sum);
//   }
// }

// calculateSum(1, 10);

// setTimeout(() => {
//   console.log("This message is displayed after 2 seconds.");
// }, 2000);

// let alpha = () => {
//   console.log("This is an arrow function.");
// };

// setTimeout(alpha, 3000);

// challange-19

// write a regular fuc-nction that takes a string and returns it with the first letter capitalized

// function capitalizeFirstLetter(str) {
//   console.log(str.charAt(0).toUpperCase() + str.slice(1));
// }

// capitalizeFirstLetter("hello"); // Output: "Hello"

//challange-20

// show an alert message that says "Please Login" after % seconds of ur website

// setTimeout(() => {
//   alert("Please Login");
// }, 5000);

// challange-21

// Make an arrow function that takes a price and a discount, and returns the price after discount.

// let calculateDiscount = (price, discount) => {
//   let discountedPrice = price - price * (discount / 100);
//   return discountedPrice;
// };

// let result = calculateDiscount(100, 10);
// console.log(result);

// challange-22
// Create a function that builds a username from a full name

// function generateUserName (firstName, lastName) {
//   let userName = firstName + lastName;
//   return userName;
// }

// let result = generateUserName("John", "Doe");
// console.log(result);

// challange-23

// write a function that takes a traffic light color and gives the correct instructions

// function trafficInstructions(color) {
//   if (color === "red") {
//     return "Stop!";
//   } else if (color === "yellow") {
//     return "Slow down!";
//   } else if (color === "green") {
//     return "Go!";
//   }
// }

// let result = trafficInstructions("red");
// console.log(result);

// strings.................................................................................

// challange-24

// Create  aprogram to take full name from user and generate a username start with @, followed their full name and ends with underscore followed by the length of full name.
// let fullName = prompt("Enter your full name:");
// let userName = `@${fullName.trim().replaceAll(" ", "")}_${fullName.length}`;
// let userName2 = `@${fullName}_${fullName.length}`;
// console.log(userName);

//challlange-25
//  Take a string and a character from the user and:

// a)Count how many times that  character appears in the string.
// b) case-insensetive version
// c)fIND ALL occurance position

// let str = prompt("Enter your string:");
// let ch = prompt("Enter your character:");

// let count = 0;
// for (let val of str) {
//   if (val.toLowerCase() === ch.toLowerCase) {
//     count++;
//   }
// }
// for (let index in str) {
//   if (str[index].toLowerCase() === ch.toLowerCase()) {
//     console.log(index);
//     count++;
//   }
// }

// console.log(count);

// challange -26
// Count the words present in a given string

// let str = "Hello i am a boy";
// let words = str.split(" ");
// let count = words.length;
// console.log(count);
// Array.isArray..............................................
// let arr = [2, 4, 5, 8, 9];
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }
// let arr = [2, 4, 5, 8, 9];

// for (let index in arr) {
//   console.log(arr[index]);
// }

// challange-27

// For an array with marks of students fund the average marks of the entire class.

// let arr = [5, 10, 15];

// let sum = arr.reduce((acc, val) => {
//   return acc + val;
// }, 0);

// let average = sum / arr.length;
// console.log(average);

//  challange-28

// Create an array with the given length(n) and fill with 0;

// let arr = new Array(10).fill(0);
// console.log(arr);

// challange-29

// Create an array with the given length (n) and store natural numbers from 1 to n.

// let n = 25;

// let arr = new  Array(25).fill(0);
// arr.forEach((item, index) => {
//     arr[index] = index + 1;
// })

// challange-30

// Consider an array of mcu heroes [ironman,captain,black widow,wanda, hulk,black panther]
// a) Add spiderman at the end and thor at the start.
// b) Remove black widow and add hawkeye in its place.
// c) Check whether captain is present in the array.

// let arr = ["ironman", "captain", "black widow", "wanda", "hulk", "black panther"];
// arr.push("spiderman");
// arr.unshift("thor");
// arr.splice(arr.indexOf("black widow"), 1, "hawkeye");
// console.log(arr.includes("captain"));

// challange-31

// How to check if given thing is array or not?How to convert other datatypes to array? what if we try to convert object into array?

// let test = 2;
// Array.isArray(test);
// console.log(Array.isArray(test));
// let test2 = "makl";
// Array.isArray(test2);
// console.log(Array.from(test2));

// challange-32
// we have three variables a,b,c.a contains any Number,b contains any string,c contains any Object,and d contains an array.Can we create an array from all these four variables? if yes how?
// let a = 1;
// let b = "dfdsfdf";
// let c = {
//   name: "manas",
// };
// let d = [1, 2, 3];
// console.log(d);
// console.log(Array.of(a, b, c, d));

// challange-33

// Check whether given string is palindrome or not.
// let str = "madam";
// let str2 = Array.from(str).reverse().join("");
// let arr = [1, 2, 3];
// let result = arr.reverse();
// console.log(result);
// let str3 = "hello";
// let revstr = str.split("").reverse().join("");

// if (str === revstr) {
//     console.log("palindrome string");
// } else {
//     console.log("not a palindrome string");
// }

// challange-34

// Capitalize the first letter of every word in sentence

// let str = "hello world";
// let arr = str.split(" ");
// let result = arr.map((item) => {
//     return item.charAt(0).toUpperCase() + item.slice(1);
// });
// console.log(result.join(" "));

// Dom Manipulation...........................................

// let div = document.createElement("div");
// let elem = document.createElement("p");
// elem.innerText = "nEW pARAGRAPH";
// // div.append(elem);
// // document.body.prepend(div);

// document.body.after(div);

// div.prepend(elem);
// div.after(elem);

// div.insertAdjacentElement("afterend", elem);

// let h1 = div.children[0];
// h1.remove();

//  challange-36

//Create a paragraph with text "This is a new paragraph" and add background to black font color using javascript.

// let p = document.createElement("p");
// p.innerText = "This is a new paragraph";
// p.style.backgroundColor = "red";
// p.style.color = "white";
// document.body.append(p);

// p.setAttribute("style", "background-color: red; color: white;");

//challange-37

//Insert a button with text "click me" as the first element inside paragraph created in challange-36

// let p = document.createElement("p");
// p.innerText = "This is a new paragraph";
// p.style.backgroundColor = "red";
// p.style.color = "white";
// document.body.append(p);

// let button = document.createElement("button");
// button.innerText = "click me";
// p.prepend(button);

//challange-38
//Create a <div> tag in html and give it a class and some styling .Now create a new class in css and try to append this class to the <div> element.

// let div = document.createElement("div");
// div.setAttribute("class", "new");

// document.body.append(div);

// Object.assign(div.style, {
//   backgroundColor: "red",
//   width: "100px",
//   height: "100px",
// });

//challange 39

//Create a function that takes node and newTagName and replace the node from the new node with changing tag name in the dom.

// function changeTageName(oldNode, newTagName) {
//   if (oldNode instanceof Element) {
//     let p = document.createElement(newTagName);
//     p.innerHTML = oldNode.innerHTML;
//     for (let attr of oldNode.attributes) {
//       p.setAttribute(attr.name, attr.value);
//     }
//     oldNode.replaceWith(p);
//   } else {
//     console.error("invalid node");
//   }
// }

// let div = document.querySelector(".box");
// changeTageName(div, "h1");

// challange -40

// Create a person object with properties:"name,age,city.then
// a) Log each property as value of "name" property is "Babu" using loops
// b)add a new property called email to the person object.
// c)remove the "city" property from the person object.

// let obj = {
//   name: "babu",
//   age: 20,
//   city: "chennai",
// };
// obj.email = "O9cYB@example.com";
// delete obj.city;
// for (let key in obj) {
//   console.log(`Value of ${key} is ${obj[key]}`);
// }

// challange-41

//Create a function that takes object with firstName, middleName, lastName and returns the full name

// let obj = {
//   firstName: "habu",
//   middleName: "kumar",
//   lastName: "lal",
// };
// function fullName(obj) {
//   return `${obj.firstName} ${obj.middleName} ${obj.lastName}`;
// }
// let full = fullName(obj);
// console.log(full);

// challange - 42;
// write a function that takes object and returns the number of properties in an object

// let obj = {
//   firstName: "habu",
//   middleName: "kumar",
//   lastName: "lal",
// };
// function countProperties(obj) {
//   return Object.keys(obj);
// }
// let keys = countProperties(obj);
// console.log(keys);

// challange-43
// write a function that returns an array of names of users who have the role "admin"

// const users = [
//     { name: "John", role: "admin" },
//     { name: "Alice", role: "user" },
//     { name: "Bob", role: "admin" },
//     { name: "Eve", role: "user" },
// ];

// function getAdminNames(users) {
//     return users.filter((user) => user.role === "admin").map((user) => user.name);
// }
// console.log(getAdminNames(users));

// challange-44

// Write a function searchProducts(products, keyword)that returns an array of products whose name includes the given keyword(case sensitive)

// const products = [
//   { id: 1, name: "apple", price: 100 },
//   { id: 2, name: "banana", price: 200 },
//   { id: 3, name: "orange", price: 150 },
//   { id: 4, name: "grape", price: 300 },
// ];
// function searchProducts(products, keyword) {
//   return products.filter((product) =>
//     product.name.toLowerCase().includes(keyword.toLowerCase()),  //true return korbe
//   );
// }
// console.log(searchProducts(products, "b"));

// challange-45

// Write a function groupByPost(comments) that returns an object grouping comments by post id.

// {
//     1: ["comment-1", "comment-2", "comment-3"],
//     2: ["comment-4"],
//     3: ["comment-5"],
//     4: ["comment-6"],
//     5: ["comment-7"],
//     6: ["comment-8"],
//     7: ["comment-9"],
//     8: ["comment-10"],
// }

// const comments = [
//   { id: 1, post_id: 1, text: "Comment 1" },
//   { id: 2, post_id: 1, text: "Comment 2" },
//   { id: 3, post_id: 1, text: "Comment 3" },
//   { id: 4, post_id: 3, text: "Comment 4" },
//   { id: 5, post_id: 4, text: "Comment 5" },
//   { id: 6, post_id: 5, text: "Comment 6" },
//   { id: 7, post_id: 6, text: "Comment 7" },
//   { id: 8, post_id: 7, text: "Comment 8" },
//   { id: 9, post_id: 8, text: "Comment 9" },
//   { id: 10, post_id: 9, text: "Comment 10" },
// ];

// function groupByPost(comments) {
//   let groupedComments = {};

//   comments.forEach((obj) => {
//     if (groupedComments.hasOwnProperty(obj.post_id)) {
//       groupedComments[obj.post_id].push(obj.text);
//     } else {
//       groupedComments[obj.post_id] = [obj.text];
//     }
//   });
//   console.log(groupedComments);
// }

// groupByPost(comments);

// challange-46

// Write a function buildQuery(params) that returns

// const params = { search: "laptop", page: 2, sort: "price" };

// function createUrl(params) {
//   let url = "";
//   for (let key in params) {
//     url = url + `${key}=${params[key]}&`;
//   }

//   let finalurl = url.slice(0, url.length - 1);
//   console.log(finalurl);
// }

// createUrl(params);

// challange-47

// Create a simple website with theme changing functionality

// let button = document.querySelector("button");
// button.addEventListener("click", () => {
//   document.body.classList.toggle("dark");
// });

// challange-48
// Solve first question by changing css class.

// let button = document.querySelector("button");
// let body = document.querySelector("body");

// button.addEventListener("click", () => {
//   if (body.className === "dark") {
//     body.className = "light";
//     button.innerText = "Light Mode";
//   } else {
//     body.className = "dark";
//     button.innerText = "Dark Mode";
//   }
// });

// challange-49

// Solve the question by toggle class.

// let button = document.querySelector("button");
// let body = document.querySelector("body");
// button.addEventListener("click", () => {
//   body.classList.toggle("dark");
//   if (body.className === "dark") {
//     button.innerText = "Light Mode";
//   } else {
//     button.innerText = "Dark Mode";
//   }
// });

// challange-50

// let incrementBtn = document.querySelector(".incrementBtn");
// let decrementBtn = document.querySelector(".decrementBtn");
// let counter = document.querySelector(".counter");
// let count = 1;
// incrementBtn.addEventListener("click", () => {
//   count++;
//   counter.innerText = count;
// });
// decrementBtn.addEventListener("click", () => {
//   if (count > 1) {
//     count--;
//     counter.innerText = count;
//   } else {
//     console.log("count can't be less than 1");
//   }
// });

// challange-51

// Create a simple form and display the submitted details on the Webpage. Ensure that if any field is left empty, the form should not be submitted.
// let form = document.querySelector("form");
// let nameInput = document.querySelector("#name");
// let emailInput = document.querySelector("#email");
// let submitBtn = document.querySelector(".submitBtn");
// let body = document.querySelector("body");
// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   if (!nameInput.value || !emailInput.value) {
//     alert("Please fill all the fields");
//     return;
//   }

//   let div = document.createElement("div");

//   div.innerHTML = `
// <p>${nameInput.value}</p>
// <p>${emailInput.value}</p>
// `;

//   body.append(div);
// });

// challange-52....................................................................................

//Create a function that returns the last element of an array.

// function getLastElement(arr) {
//   return arr[arr.length - 1];
// }

// let arr = [1, 4, 2, 5, 7, 9];

// let lastElement = getLastElement(arr);
// console.log(lastElement);

//challange-53
// find the combination of two array

// let arr1 = [1, 2, 3, 4, 5];
// let arr2 = [6, 7, 8, 9, 10];

// let arrjoin = arr1.concat(arr2);
// let arrJoin = [...arr1, ...arr2]

// console.log(arrjoin);

// challange-54

//Genarate a random integer between 0 to 18
// let randomNumber = Math.random() * 19;

// let FloorNumber = Math.floor(randomNumber);

// console.log(FloorNumber);

//challange-54

// Create a function that takes an array containing both numbers and strings, and returns a new array containing only the string values

// let arr = [1, 4, 2, 5, 7, 9, "babu", "azam", "koli"];

// let result = arr.filter((item) => {
//   if (typeof item === "string") {
//     return true;
//   } else {
//     return false;
//   }
//   if (typeof item === "string") {
//     return true;
//   } else {
//     return false;
//   }
//   return typeof item === "string";
// });

// console.log(result);

//challange-55
//Find the maximum number in array

// let arr = [1, 4, 2, 5, 7, 9];

// let arr1 = Math.max(...arr);
// console.log(arr1);

//challange-56

//Write a function that returns the length of a given object (number of keys)

// let obj = {
//   name: "babu",
//   age: 21,
// };
// function func(obj) {
//   let keys = Object.keys(obj).length;
//   console.log(keys);
// }

// func(obj);

//......................... Math.random case

// let min = 1;
// let max = 10;

// let result = Math.random() * (max - min + 1) + min;
// let final = Math.floor(result);
// console.log(final);
//.................................................

// Challange - 57;

//In an array of objects filter out those  objects which have gender's value male.

// let arr = [
//   {
//     name: "boby",
//     age: 21,
//     gender: "female",
//   },

//   {
//     name: "babu",
//     age: 22,
//     gender: "male",
//   },

//   {
//     name: "habu",
//     age: 23,
//     gender: "male",
//   },
// ];

// let filtergender = arr.filter((item) => {
//   return item.gender === "male";
// });

// console.log(filtergender);

//Challange - 58

// Given an array of strings, return a new array where all strings are in uppercase

// let arr = ["habu", "babu", "lebu", "tabu"];

// let newarr = arr.map((item) => {
//   return item.toUpperCase();
// });

// console.log(newarr);

//Challange - 59

//Check if an object is empty (has no key)

// let obj = {};

// let keysarr = Object.keys(obj);

// let isEmptyObject = keysarr.length < 1;

// if (isEmptyObject) {
//   console.log("object is empty");
// } else {
//   console.log("object is not empty");
// }

//Challange- 60
// let arr = [10, 20, 30, 40, 50];
// let result = arr.map((item) => {
//   return item * 2;
// });

// console.log(result);

//Challange - 61
//Convert an array of strings into a single comma-seperated strings

// let arr = [1, 4, 2, 5, 7, 9, "babu", "azam", "koli"];

// let string = arr.join();
// console.log(string);

//Challange - 62
//Write a function to flaten a nested array (one deep level)

// let arr = [1, 2, 3, 4, ["a", "b", "c"], 5];
// arr.splice(4, 1, ...arr[4]);
// console.log(arr);

// console.log(arr.flat())

//Challange - 63

//Write a function that checks if all elements in an array are numbers
// let arr = [1, 4, 2, 5, 7, 9, "babu", "azam", "koli"];
// function newarr(arr) {
//   return arr.filter((item) => {
//     return typeof item === "number";
//   });
// }
// let result = newarr(arr);
// console.log(result);

// let isnumber = arr.every((elem) => {
//   typeof elem === "number";
// });
// console.log(isnumber);

// Challange 64
//Build a Simple isPrime() function to check if a number is prime
// function isPrime(num) {
//   if (num === 0 || num === 1) {
//     return false;
//   }

//   for (let i = 2; i <= Math.sqrt(num); i++) {
//     if (num % i === 0) return false;
//   }

//   return true;
// }

// console.log(isPrime(4));

//Challange-65

//Create a function that removes duplicate values from an array

// function removeDuplicate(arr) {
//   let set = new Set(arr);
//   return [...set];
// }

// let result = removeDuplicate([1, 1, 2, 3, 3, 45, 66, 66, 10]);
// console.log(result);

//Challange- 66
//Create a function that reverse each word af a given sentence.

// let str = "Mai hun manas";
// let result = str.split(" ").map((item) => {
//   let reverseword = item.split("").reverse().join("");
//   return reverseword;
// });
// console.log(result.join(""));

// Challange -67
//In an array of numbers and strings only add those numbers which are not strings

// let arr = [1, 4, 2, 5, 7, 9, "babu", "azam", "koli"];
// let sum = 0;

// arr.forEach((item) => {
//   if (typeof item === "number") {
//     sum += item;
//   }
// });
// console.log(sum);

//Challange 68

//How would you check if a number is an integer
// let num = 123;

// console.log(Number.isInteger(num));

// Challange-69
// Write a javascript function that reverse a number

// function reverseNumber(num) {
//   console.log(num.toString().split("").reverse().join(""));
// }

// reverseNumber(12345);

//Challange-70

//write a javascript function that returns a passed string with letters in alphabetical order

// let string = "manas kumar lal";

// function reversal(string) {
//   return string.split(" ").sort().join(" ");
// }

// let result = reversal(string);
// console.log(result);

//Challange -71

// write a javascript function that accepts a string as a parameter and converts the first letter of each word of this string in upper case.

// let string = "md bahauddin babu";

// const vapitalize = (string) => {
//   let resultarr = string.split(" ").map((item) => {
//     return item.charAt(0).toUpperCase() + item.slice(1);
//   });
//   return resultarr.join(" ");
// };
// let result = vapitalize(string);
// console.log(result);

// Challange - 72

//Write a javascript function to get  the first element of an array Passing a parameter "n" will return the first "n" elements of the array

// function getarrayElement(arr, n) {
//   if (!n) {
//     return arr[0];
//   } else if (n > arr.length) {
//     console.log("not found");
//   } else {
//     return arr.slice(0, n);
//   }
// }

// let result = getarrayElement([2, 5, 9, 1], 4);
// console.log(result);

//Challange-73

//Write a js function to get the number of occurances of each letter in specified string.

// let str = "Manas";

// function getOccur(str) {
//   let obj = {};

//   str.split("").forEach((item) => {
//     if (obj.hasOwnProperty(item)) {
//       obj[item]++;
//     } else {
//       console.log("nehi hai", obj[item]);
//       obj[item] = 1;
//     }
//   });
//   for (let key in obj) {
//     console.log(`${key} holo ${obj[key]} bar`);
//   }
// }

// getOccur(str);

//Challange -74

//Write a javascript program to find the most frequent item of an array

// 74/75 due..............................................

// Challange-76
// how can you updatae the DOM based on user input in real-time

// let name = document.querySelector("#name");
// let email = document.querySelector("#email");
// let nameValue = document.querySelector(".nameValue");
// let emailValue = document.querySelector(".emailValue");

// name.addEventListener("input", function (e) {
//   nameValue.innerText = e.target.value;
// });

// email.addEventListener("input", function (e) {
//   emailValue.innerText = e.target.value;
// });

// Challange-77

//How would you handle form validation in real time and show error messages dynamically

// let name = document.querySelector("#name");
// let email = document.querySelector("#email");
// let nameValue = document.querySelector(".nameValue");
// let emailValue = document.querySelector(".emailValue");
// let form = document.querySelector("#form");
// let nameError = document.querySelector(".error1");
// let emailError = document.querySelector(".error2");

// name.addEventListener("input", function (e) {
//   let names = e.target.value;
//   if (names.length < 3) {
//     nameError.innerText = "name should be three characters long";
//   } else {
//     nameError.innerText = "";
//   }
// });

// email.addEventListener("input", function (e) {
//   let emails = e.target.value;
//   if (!emails.includes("@") || !emails.includes(".")) {
//     emailError.innerText = "email is invalid.";
//   } else {
//     emailError.innerText = "";
//   }
// });
// form.addEventListener("onSubmit", function (e) {
//   e.target.preventDefault;
// });

// Challange-78

//How do you find the closest ancestor element that matches a selector

// let child = document.querySelector("#child");

// child.addEventListener("click", (e) => {
//   console.log(e.target.closest(".parent"));
// });

// Challange-79
//How would you toggle a class an element when another element is clicked

let parent = document.querySelector(".parent");

let button = document.querySelector("button");

button.addEventListener("click", function () {
  parent.classList.toggle("showbar");
});
