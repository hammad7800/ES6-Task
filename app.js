// Question 1 

// var userName = "Hammad";

// let age = 20;

// const country = "Pakistan";

// console.log(userName);
// console.log(age);
// console.log(country);

// console.log(window.userName); 
// console.log(window.age);      
// console.log(window.country); 

// Question 2

// function showData() {
    
//     var userName = "Hammad";

//     let age = 20;

//     const country = "Pakistan";

//     console.log(userName);
//     console.log(age);
//     console.log(country);
// }

// showData();

// console.log(userName);
// console.log(age);
// console.log(country);

// Question 3

// if (true) {

//     var userName = "Hammad";

//     let age = 20;

//     const country = "Pakistan";
// }

// console.log(userName); 

// console.log(age);      // Error
// console.log(country);  // Error

// Question 4

// console.log(userName);

// var userName = "Hammad";

// Question 5

// console.log(age);
// let age = 20;

// console.log(country);
// const country = "Pakistan";

// Question 6

// var name = "Hammad";
// var name = "Ali";

// console.log(name); // Ali

// let age = 20;
// let age = 25; // Error


// const country = "Pakistan";
// const country = "India"; 

// Question 7

// var name = "Hammad";
// name = "Ali";

// console.log(name);


// let age = 20;
// age = 25;

// console.log(age);


// // const cannot be reassigned
// const country = "Pakistan";
// country = "India"; 

// console.log(country);

// Question 8

// {
//     console.log(age);

//     let age = 20;
// }

// {
//     console.log(country);

//     const country = "Pakistan";
// }

// Question 9


// function test() {
//     var message = "Hello";
//     console.log(message);
// }

// test();



// let score = 10;
// score = 20;

// console.log(score);


// const pi = 3.14;

// console.log(pi);


// Question 10

// let firstName = "Hammad";
// let lastName = "Memon";

// let fullName = `${firstName} ${lastName}`;

// console.log(fullName);

// Question 11

// let address = `
// House No 123
// Main Street
// Karachi, Pakistan
// `;

// console.log(address);

// Question 12

// let num1 = 10;
// let num2 = 20;

// let result = `The sum of ${num1} and ${num2} is ${num1 + num2}`;

// console.log(result);

// Question 13

// function multiply(a, b) {
//     return a * b;
// }

// let result = `The product is ${multiply(5, 10)}`;

// console.log(result);

// Question 14

// function myTag(strings) {
//     console.log(strings);
// }

// myTag`Hello World`;

// Question 15

// function upperCaseTag(strings) {
//     return strings[0].toUpperCase();
// }

// let result = upperCaseTag`hello world`;

// console.log(result);

// Question 16

// let hour = new Date().getHours();

// let message = `${hour < 12 ? "Good Morning" : "Good Afternoon"}`;

// console.log(message);

// Question 17

// const shoppingList = ["Milk", "Bread", "Eggs", "Rice", "Sugar"];

// const htmlList = `
// <ul>
//   ${shoppingList.map(item => `<li>${item}</li>`).join("")}
// </ul>
// `;

// console.log(htmlList);

// Question 18

// const message = `This is a backtick character: \``;

// console.log(message);

// Question 19

// const students = [
//   { name: "Ali", marks: 85 },
//   { name: "Sara", marks: 92 },
//   { name: "Ahmed", marks: 78 }
// ];

// const tableRows = students
//   .map(student => `
//     <tr>
//       <td>${student.name}</td>
//       <td>${student.marks}</td>
//     </tr>
//   `)
//   .join("");

// const htmlTable = `
// <table border="1">
//   <thead>
//     <tr>
//       <th>Name</th>
//       <th>Marks</th>
//     </tr>
//   </thead>
//   <tbody>
//     ${tableRows}
//   </tbody>
// </table>
// `;

// console.log(htmlTable);


// Question 20

// const age = 20;

// const canVote = age >= 18 ? "Yes" : "No";

// console.log(canVote);

// Question 21

// const number = 7;

// const evenOrOdd = number % 2 === 0 ? "Even" : "Odd";

// console.log(evenOrOdd);

// Question 22

// const score = 85;

// const grade =
//   score >= 90 ? "A" :
//   score >= 80 ? "B" :
//   score >= 70 ? "C" :
//   score >= 60 ? "D" :
//   "F";

// console.log(grade);


// Question 23

// const isLoggedIn = true;

// const statusMessage = isLoggedIn && true ? "Welcome back!" : "Please log in";

// console.log(statusMessage);


// Question 24

// const isMember = true;
// const purchaseAmount = 150;

// const discount =
//   isMember && purchaseAmount > 100
//     ? purchaseAmount * 0.10
//     : 0;

// console.log(discount);

// Question 25

// function maxValue(a, b) {
//   return a > b ? a : b;
// }

// const result = maxValue(10, 25);

// console.log(result);

// Question 26

// function greet(name) {
//   return name ? `Hello, ${name}!` : "Hello, guest!";
// }

// console.log(greet("Ali"));

// console.log(greet());


// Question 27

// const numbers = [1, 2, 3, 4, 5, 6];

// const resultArray = numbers.map(num =>
//   num % 2 === 0 ? num * 2 : num * 3
// );

// console.log(resultArray);

// Question 28

// const words = ["hi", "hello", "cat", "apple", "sun", "window"];

// const filteredWords = words.filter(word =>
//   word.length > 3 ? true : false
// );

// console.log(filteredWords);

// Question 29

// const originalArray = [10, 20, 30, 40];

// const copiedArray = [...originalArray];

// console.log("Original Array:", originalArray);
// console.log("Copied Array:", copiedArray);

// console.log(originalArray === copiedArray);


// Question 30

// const array1 = [1, 2, 3];
// const array2 = [4, 5, 6];

// const mergedArray = [...array1, ...array2];

// console.log(mergedArray);


// Question 31

// const numbers = [2, 3, 4];

// const updatedArray = [1, ...numbers, 5];

// console.log(updatedArray);

// Question 32

// const originalObject = {
//   name: "Ali",
//   age: 20,
//   city: "Karachi"
// };

// const copiedObject = { ...originalObject };

// console.log("Original Object:", originalObject);
// console.log("Copied Object:", copiedObject);

// console.log(originalObject === copiedObject);

// Question 33

// const object1 = {
//   name: "Ali",
//   age: 20,
//   city: "Karachi"
// };

// const object2 = {
//   age: 25,
//   city: "Lahore",
//   country: "Pakistan"
// };

// const mergedObject = { ...object1, ...object2 };

// console.log(mergedObject);

// Question 34

// const user = {
//   name: "Ali",
//   age: 22,
//   email: "ali@gmail.com"
// };

// const updatedUser = {
//   ...user,
//   email: "ali123@gmail.com",
//   address: "Karachi, Pakistan"
// };

// console.log(updatedUser);

// Question 35

// function sum(a, b, c) {
//   return a + b + c;
// }

// const numbers = [10, 20, 30];

// const result = sum(...numbers);

// console.log(result);

// Question 36

// function combineArrays(...arrays) {
//   return [].concat(...arrays);
// }

// const result = combineArrays(
//   [1, 2, 3],
//   [4, 5],
//   [6, 7, 8]
// );

// console.log(result);

// Question 37

// function multiply(num, ...args) {
//   return args.map(value => value * num);
// }

// const result = multiply(2, 3, 4, 5, 6);

// console.log(result);

// Question 38

// const nestedArray = [[1, 2], [3, 4]];

// const copiedArray = [...nestedArray];

// copiedArray[0][0] = 99;
// copiedArray[1].push(5);

// console.log("Original Array:", nestedArray);
// console.log("Copied Array:", copiedArray);

// Question 39

// function sum(...numbers) {
//   return numbers.reduce((total, num) => total + num, 0);
// }

// console.log(sum(1, 2, 3));
// console.log(sum(10, 20));
// console.log(sum(5, 5, 5, 5, 5));

// Question 40

// function average(...numbers) {
//   const sum = numbers.reduce((total, num) => total + num, 0);
//   return sum / numbers.length;
// }

// console.log(average(10, 20, 30));
// console.log(average(5, 15));
// console.log(average(2, 4, 6, 8, 10));


// Question 41

// const numbers = [10, 20, 30, 40, 50];

// // Destructure first element and rest of the elements
// const [first, ...rest] = numbers;

// console.log("First:", first);
// console.log("Rest:", rest);


// Question 42

// const colors = ["red", "green", "blue", "yellow", "purple"];

// const [, , ...remainingColors] = colors;

// console.log(remainingColors);

// Question 43

// const person = {
//   name: "Ali",
//   age: 22,
//   email: "ali@gmail.com",
//   address: "Karachi, Pakistan"
// };

// const { name, email, ...rest } = person;

// console.log("Name:", name);
// console.log("Email:", email);
// console.log("Rest:", rest);

// Question 44

// const student = {
//   id: 101,
//   name: "Sara",
//   grades: [85, 90, 88],
//   info: {
//     age: 21,
//     major: "Computer Science"
//   }
// };

// const {
//   id,
//   name,
//   info: { major },
//   ...rest
// } = student;

// console.log("ID:", id);
// console.log("Name:", name);
// console.log("Major:", major);
// console.log("Rest:", rest);

// Question 45

// function filterEven(...numbers) {
//   return numbers.filter(num => num % 2 === 0);
// }

// console.log(filterEven(1, 2, 3, 4, 5, 6));
// console.log(filterEven(10, 15, 20, 25));
// console.log(filterEven(7, 9, 11));

// Question 46

// function combineAndSort(...arrays) {
//   return arrays.flat().sort((a, b) => a - b);
// }

// console.log(combineAndSort([5, 2, 9], [1, 4], [8, 3]));
// console.log(combineAndSort([10, 20], [15, 5, 0]));
// console.log(combineAndSort([7], [2, 6], [1, 9, 3]));

// Question 47

// const fruits = ["apple", "banana", "cherry"];

// const [firstFruit, secondFruit, thirdFruit] = fruits;

// console.log(firstFruit);
// console.log(secondFruit);
// console.log(thirdFruit);

// Question 48

// const colors = ["red", "green", "blue", "yellow"];

// const [primaryColor, , tertiaryColor] = colors;

// console.log(primaryColor);
// console.log(tertiaryColor);

// Question 49
// const numbers = [1, 2, 3, 4, 5];

// const [firstNumber, ...remainingNumbers] = numbers;

// console.log("First Number:", firstNumber);
// console.log("Remaining Numbers:", remainingNumbers);


// Question 50

// const person = {
//   name: "Ali",
//   age: 25,
//   city: "Karachi"
// };

// const { name, age, city } = person;

// console.log(name);
// console.log(age);
// console.log(city);

// Question 51

// const car = {
//   make: "Toyota",
//   model: "Corolla",
//   year: 2022
// };

// const { make: carMake, model: carModel, year: carYear } = car;

// console.log(carMake);
// console.log(carModel);
// console.log(carYear);

// Question 52

// const settings = {
//   theme: "dark"
// };

// const { theme, language = "English" } = settings;

// console.log(theme);
// console.log(language);

// Question 53

// const nestedArray = [
//   [1, 2],
//   [3, 4],
//   [5, 6]
// ];

// const [[a], [b], [c]] = nestedArray;

// console.log(a);
// console.log(b);
// console.log(c);

// Question 54

// const profile = {
//   username: "Ali123",
//   details: {
//     email: "ali@example.com",
//     address: "Karachi, Pakistan"
//   }
// };

// const {
//   username,
//   details: { email, address }
// } = profile;

// console.log(username);
// console.log(email);
// console.log(address);

// Question 55

// const data = {
//   id: 101,
//   info: [
//     { name: "Alice" },
//     { age: 25 }
//   ]
// };

// const {
//   id,
//   info: [{ name }, { age }]
// } = data;

// console.log(id);
// console.log(name);
// console.log(age);

// Question 56

// function printCoordinates([x, y]) {
//   console.log("X:", x);
//   console.log("Y:", y);
// }

// printCoordinates([10, 20]);
// printCoordinates([5, 15]);
// printCoordinates([100, 200]);


// Question 57

// function displayUser({ name, age }) {
//   console.log("Name:", name);
//   console.log("Age:", age);
// }

// displayUser({ name: "Ali", age: 22 });
// displayUser({ name: "Sara", age: 25 });
// displayUser({ name: "Ahmed", age: 30 });

// Question 58

// const book = {
//   title: "The Alchemist",
//   author: "Paulo Coelho",
//   year: 1988
// };

// const keys = Object.keys(book);

// console.log(keys);

// Question 59

// const student = {
//   name: "Ali",
//   age: 20,
//   grade: "A",
//   school: "ABC College"
// };

// const keys = Object.keys(student);

// const numberOfProperties = keys.length;

// console.log(numberOfProperties);

// Question 60

// const product = {
//   name: "Laptop",
//   price: 1200,
//   category: "Electronics"
// };

// const keys = Object.keys(product);

// keys.forEach(key => {
//   console.log(key + ":", product[key]);
// });

// Question 61

// const movie = {
//   title: "Inception",
//   director: "Christopher Nolan",
//   year: 2010,
//   genre: "Sci-Fi"
// };

// const values = Object.values(movie);

// console.log(values);

// Question 62

// const scores = {
//   math: 85,
//   science: 90,
//   english: 78
// };

// const values = Object.values(scores);

// const total = values.reduce((sum, value) => sum + value, 0);

// console.log(total);

// Question 63

// const user = {
//   username: "Ali123",
//   email: "ali@example.com",
//   location: "Karachi"
// };

// const values = Object.values(user);

// values.forEach(value => {
//   console.log(value);
// });

// Question 64

// const car = {
//   make: "Toyota",
//   model: "Corolla",
//   year: 2022
// };

// const entries = Object.entries(car);

// console.log(entries);

// Question 65

// const person = {
//   firstName: "Ali",
//   lastName: "Khan",
//   age: 25
// };

// const entries = Object.entries(person);

// console.log(entries);

// Question 66

// const settings = {
//   theme: "dark",
//   notifications: true,
//   privacy: "high"
// };

// const entries = Object.entries(settings);

// entries.forEach(([key, value]) => {
//   console.log(key + ":", value);
// });

// Question 67

// const inventory = {
//   apples: 5,
//   bananas: 20,
//   oranges: 12,
//   grapes: 8
// };

// const filteredKeys = Object.keys(inventory).filter(
//   key => inventory[key] > 10
// );

// console.log(filteredKeys);

// Question 68

// const temperatures = {
//   morning: 20,
//   afternoon: 30,
//   evening: 25
// };

// const fahrenheitTemps = Object.fromEntries(
//   Object.entries(temperatures).map(([time, celsius]) => {
//     const fahrenheit = (celsius * 9) / 5 + 32;
//     return [time, fahrenheit];
//   })
// );

// console.log(fahrenheitTemps);

// Question 69

// const roles = {
//   admin: "Alice",
//   editor: "Bob",
//   viewer: "Charlie"
// };

// const swappedRoles = Object.fromEntries(
//   Object.entries(roles).map(([key, value]) => {
//     return [value, key];
//   })
// );

// console.log(swappedRoles);

// Question 70

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// function filterAndMap(arr, filterFn, mapFn) {
//   return arr.filter(filterFn).map(mapFn);
// }

// const result = filterAndMap(
//   numbers,
//   num => num % 2 !== 0,   
//   num => num * num        
// );

// console.log(result);
