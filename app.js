// Task 1

var numbers = [10, 20, 30, 40];
var sum = 0;

for (var i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}

document.write("Sum of Total numbers is : ", sum + "<br/>");


// Task 2

var numbers = [10, 20, 30, 40];
var sum = 0;

for (var i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}

var average = sum / numbers.length;

document.write("Average:", average + "<br/>");

// Task 3 

var userNames = ["asif"];
var passwords = ["123"];

var userName = prompt("Enter User Name");
var password = prompt("Enter Password");

if (userName === userNames[0] && password === passwords[0]) {
    alert("Login Successful");
}
else {
    alert("Invalid User Name or Password");
}

// Task 4

var amount = +prompt("Enter Shopping Amount");

var discount = 0;
var finalAmount;

if (amount >= 5000) {
    discount = amount * 20 / 100;
}
else if (amount > 2000 && amount <= 5000) {
    discount = amount * 10 / 100;
}
else {
    discount = 0;
}

finalAmount = amount - discount;

document.write("Shopping Amount:", amount + "<br/>" );
document.write("Discount:", discount + "<br/>");
document.write("Final Amount:", finalAmount);