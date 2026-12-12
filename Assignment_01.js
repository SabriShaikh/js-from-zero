
/*
Datatype Assignments
===============================

1. Identify the datatype
Create variables for the following values and identify their datatype:
- 25
- "JavaScript"
- true
- undefined
- null
- 123.45
- 12345678901234567890n
- Symbol("id")
Task: Print both the value and its datatype.1. Identify the datatype
Create variables for the following values and identify their datatype:
*/

console.log("******** Datatype Assignments ******")

console.log("______Numeric Datatyoe______")

let num = 25
console.log("Value of num :"+num)
console.log("Type of num :"+typeof num)

console.log("______String Datatype______")

let str = "Javascript"
console.log("Value of str :"+str)
console.log("Type of str :"+typeof str)

console.log("______Boolean Datatype______")

let bol = true
console.log("Value of bol :"+bol)
console.log("Type of bol :"+typeof bol)

console.log("______Undefined Datatype______")

let school;
console.log("Value of school :"+school);
console.log("Type of school :"+typeof school);

console.log("______Null Datatype______")
let schoolLocation = null;
console.log("Value of schoolLocation :"+schoolLocation);
console.log("Type of schoolLocation :"+typeof schoolLocation);

console.log("______Number Datatype______")
let price = 99.95;
console.log("value of price :"+price);
console.log("Type of price :"+typeof price);

console.log("______BigInteger Datatype______")
let no= 12345678901234567890n;
console.log("Value of no :"+no);
console.log("Type of No :"+typeof no);

console.log("______Symbol Datatypes_______")
let id = Symbol("id");
console.log("Value of id: "+id.description);
console.log("Type of id :"+typeof id);

/* 2. Create Variables of Different Datatypes
Create one variable for each of the following datatypes:
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol
- Object
Print all variables */

let sName = 'Sabri';
let num1 = 103;
let isActive = true;
let age;
let location = null;
let bnum = 12345678901234567890n;
let id1 = Symbol("Hello");
let obj={};
console.log(sName,num1,isActive,age,location,bnum,id1.description,obj);


/* 

3. Predict the Output
Without running the code, predict the output:

*/
console.log(typeof 100); //Numbers
console.log(typeof "100"); //String
console.log(typeof true); // boolean
console.log(typeof undefined); //undefined
console.log(typeof null); // Object
console.log(typeof 100n); // BigInterger


/* 
4. Student Information
Create variables to store:
- Student name
- Student age
- Student percentage
- Whether the student has completed the course
- Student's grade
Use appropriate JavaScript datatypes.
*/

let stName = "Sanju";
let sAge = 22;
let spercent = 80;
let scompletedCourse = true;
let sgrade = 'A';

/*

5.Create two variables:
let userName;
let userEmail = null;
Print both values and their datatypes.
Then answer:
1. What is the difference between undefined and null?
2. What does typeof userName return?
3. What does typeof userEmail return?
4. Why is typeof null considered unusual in JavaScript?

*/
let userName;
console.log("Value of username :"+userName);
console.log("Type of Username :"+typeof userName);

let userEmail = null;
console.log("Value of userEmail :"+userEmail);
console.log("Type of userEmail :"+typeof userEmail);

/*
1. What is the difference between undefined and null?
Undefined : it is a variable which is declared but value is not defined
Null : It is a variable which has value but object reference value is missing
2. What does typeof userName return? //Undefined

3. What does typeof userEmail return? // Object
4. Why is typeof null considered unusual in JavaScript?
Because it returns Object value as its return type.

*/
