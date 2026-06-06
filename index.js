// TASK 1

// var num = +prompt("Enter a positive integer:");

// if(num <= 0){
//     alert("Enter a positive integer");
// }else{
//     document.write("number: " + num + "<br>");
//     document.write("round off value: " + Math.round(num) + "<br>");
//     document.write("floor value: " + Math.floor(num) + "<br>");
//     document.write("ceil value: " + Math.ceil(num) + "<br>");
// }

// TASK 2

// var num = +prompt("Enter a negative integer:");

// if(num >= 0){
//     alert("Enter a negative integer");
// }else{
//     document.write("number: " + num + "<br>");
//     document.write("round off value: " + Math.round(num) + "<br>");
//     document.write("floor value: " + Math.floor(num) + "<br>");
//     document.write("ceil value: " + Math.ceil(num) + "<br>");
// }

// TASK 3

// var input = +prompt("Enter a number I will convert it to absolute value")

// var absValue = Math.abs(input);

// document.write("The absolute value of "+ input + " is " + absValue);

// TASK 4

// var firstDiceValue = Math.floor(Math.random() * 6);
// var secondDiceValue = Math.floor(Math.random() * 6);

// document.write("random dice value: "+ firstDiceValue)
// document.write("random dice value: "+ secondDiceValue)

// TASK 5

// var firstToss = Math.floor(Math.random() * 2) + 1;
// var secondToss = Math.floor(Math.random() * 2) + 1;

// if (firstToss === 1 ) {
//     document.write("1<br>Random Coin Value: Tails");
// } else {
//     document.write("2<br>Random Coin Value: Heads");
// }
// document.write("<br>");
// if (secondToss === 1 ) {
//     document.write("1<br>Random Coin Value: Tails");
// } else {
//     document.write("2<br>Random Coin Value: Heads");
// }   

// TASK 6

// var randomNumber = Math.floor(Math.random() * 100);

// document.write("random number between 1 and 100: "+randomNumber)

// TASK 7

// var weightInput = prompt("Enter your weight:");

// var weight = parseFloat(weightInput);

// document.write("The weight of user is " + weight + " kilograms");

// TASK 8

// var secretNumber = Math.floor(Math.random() * 10) + 1;

// var userGuess = +prompt("Guess the secret number between 1 and 10:");

// if (userGuess === secretNumber) {
//     alert("Congratulations! You guessed the secret number.");
   
// } else {
//     alert("Try again!");
// }