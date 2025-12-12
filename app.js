// Chapter 1

alert("Welcome to JavaScript!");

var name = prompt("Enter your name");
alert("Your name is " + name);

var color = prompt("Enter your favourite color");
alert("Your favourite color is " + color);

// Chapter 2

var firstName = "Shah";
var lastName = "Hussain";
alert(firstName + " " + lastName);

var city = "Karachi";
alert("You live in " + city);

var city = "Karachi";
alert("You live in " + city);

var hobby = "Cricket";
alert("My hobby is " + hobby);

// Chapter 3

var a = 5;
var b = 7;
alert(a + b);

var marks = 60;
if(marks >= 50){
  alert("Pass");
} else {
  alert("Fail");
}

var age = 20;
if(age > 18){
  alert("You are adult");
}

// Chapter 4

var myName = "Shah";
var age = 20;
var cityName = "Lahore";
alert("Legal names created");

alert("Illegal: 1name, my-name, var");

var vars = ["myName", "age", "city"];
alert(vars);

// Chapter 5

var x = 10;
var y = 3;
alert(x + y);
alert(x - y);

var a = 6;
var b = 2;
alert(a * b);
alert(a / b);
alert(a % b);

var n = 5;
n++;
alert(n);

// Chapter 6

var num = 10;
num++;
num--;
alert(num);

var a = 5;
a += 3;
a -= 2;
alert(a);

var b = 4;
b *= 2;
b /= 2;
alert(b);

// Chapter 7

var result = (2 + 3) * 4;
alert(result);

var a = 2, b = 3, c = 4;
alert(a + b * c - 2);

var x = (2 + (3 * 4)) - 1;
alert(x);

// Chapter 8

var fn = "Shah";
var ln = "Hussain";
alert(fn + " " + ln);

var city = "Karachi";
alert("Welcome from " + city);

alert("Hello " + "how are " + "you?");

// Chapter 9

var c = prompt("Colour?");
alert("Your favorite color is " + c);

var age = prompt("Enter age");
alert("Your age is " + age);

var fruit = prompt("Enter fruit");
alert(fruit);

// Chapter 10

var n = 12;
if(n > 10){
  alert("Number is greater than 10");
}

var marks = 55;
if(marks >= 50){
  alert("Pass");
}

var age = 15;
if(age < 18){
  alert("Minor");
}

// Chapter 11

alert(5 > 3);

var a = 5, b = 5;
if(a == b){
  alert("Numbers are equal");
} else {
  alert("Not equal");
}

alert(4 <= 6);

// Chapter 12

var marks = 80;
if(marks >= 90){
  alert("A");
} else if(marks >= 70){
  alert("B");
} else {
  alert("C");
}

var age = 14;
if(age < 12){
  alert("Child");
} else if(age < 18){
  alert("Teen");
} else {
  alert("Adult");
}

var t = 25;
if(t > 30){
  alert("Hot");
} else if(t > 20){
  alert("Warm");
} else {
  alert("Cold");
}

// Chapter 13

var n = 8;
if(n > 0 && n % 2 == 0){
  alert("Positive and even");
}

var m = 70;
if(m >= 50 && m <= 100){
  alert("Valid Marks");
}

var x = 15;
if(x % 3 == 0 && x % 5 == 0){
  alert("Divisible by 3 and 5");
}

var age = 20;
var hasID = true;

if(age >= 18){
  if(hasID){
    alert("Allowed");
  }
} else {
  alert("Not Allowed");
}

var n = 6;
if(n > 0){
  if(n % 2 == 0){
    alert("Even");
  }
}

var marks = 60;
var extraCredit = true;
if(marks >= 50){
  if(extraCredit){
    alert("Pass with credit");
  }
}

// Chapter 15

var fruits = ["Apple","Banana","Mango","Orange","Grapes"];
alert(fruits);

var num = [1,2,3,4,5];
alert(num[0]);
alert(num[4]);

var colors = ["Red","Blue","Green"];
alert(colors);

// Chapter 16

var f = ["Apple","Mango"];
f.push("Banana");
alert(f);

var f = ["Apple","Mango","Banana"];
f.pop();
alert(f);

var a = ["Red","Blue"];
a.unshift("Green");
a.shift();
alert(a);

// Chapter 17

var a = ["A","C"];
a.splice(1,0,"B");
alert(a);

var a = ["A","B","C","D"];
a.splice(2,1);
alert(a);

var a = ["Red","Blue","Green","Yellow"];
alert(a.slice(1,3));

// Chapter 18

for(var i=1; i<=5; i++){
  alert(i);
}

var a = ["A","B","C"];
for(var i=0; i<a.length; i++){
  alert(a[i]);
}

for(var i=1; i<=10; i++){
  if(i % 2 != 0){
    alert(i);
  }
}

// Chapter 19

var a = [1,2,-3,4];
for(var i=0; i<a.length; i++){
  if(a[i] < 0){
    break;
  }
  alert(a[i]);
}

var a = [1,4,7];
var flag = false;

for(var i=0; i<a.length; i++){
  if(a[i] % 2 == 0){
    flag = true;
  }
}
alert(flag);

var a = [10,20,60,5];
for(var i=0; i<a.length; i++){
  if(a[i] > 50){
    break;
  }
}
alert("Stopped");

// Chapter 20

for(var i=1; i<=3; i++){
  for(var j=1; j<=10; j++){
    alert(i + " x " + j + " = " + (i*j));
  }
}

var a = [[1,2],[3,4]];
for(var i=0; i<a.length; i++){
  for(var j=0; j<a[i].length; j++){
    alert(a[i][j]);
  }
}

var a = [1,2];
var b = [3,4];
for(var i=0; i<a.length; i++){
  for(var j=0; j<b.length; j++){
    alert(a[i] + b[j]);
  }
}

// Chapter 21

var s = "hello";
alert(s.toUpperCase());

var s = "hello";
alert(s.toUpperCase());

var s = "hello";
alert(s.charAt(0).toUpperCase());

// Chapter 22

var s = "JavaScript";
alert(s.length);

var s = "Hello";
alert(s.slice(0,3));

var s = "Hello";
alert(s.slice(-3));

// Chapter 23

var s = "I love JavaScript";
alert(s.indexOf("love"));

var s = "banana";
alert(s.lastIndexOf("a"));

var s = "apple pie";
alert(s.includes("pie"));

// Chapter 24

var s = "Hello";
alert(s.charAt(2));

var s = "Hello";
alert(s.charAt(s.length-1));

var s = "Hello";
alert(s.charAt( Math.floor(s.length/2) ));

// Chapter 25

var s = "I love apples";
alert(s.replace("apples","mangoes"));

var s = "banana";
alert(s.replaceAll("a","x"));

var s = "I like ice cream";
alert(s.replace("ice","chocolate"));

