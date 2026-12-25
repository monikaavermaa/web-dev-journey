//primitive types -- number string boolean null and undefined
//symbol and bigINT - not commonly used data types

// js console on web browser write clear() to clear
// REPL - READ EVALUATE PRINT LOOP

//NUMBERS
//js has one number type
//positive numbers
// negative numbers
// whole and decimal numbers
// all of them are considered numbers by js
// basic math operators are there built in js 
// follows PEMDAS -- parenthesis exponents multiplication division addition and subtraction (L-R)

// modular--> remainder operator %
//exponential --> **


// wtf is NAN
// nan is a numeric value which represents NOT A NUMBER
// 0/0 NaN

// typeof --> tells the datatype of given value 
// typeof NaN gives number 
// it is technically a number
// NaN gives NaN if operated with any other datatype

// let someName=value; 

let year=1985;
// inside the console we dont really need a semi colon 
// js adds it automatically

let numHens=5;
let numRooster=6;
TotalChickes=numHens+numRooster;
console.log(TotalChickes); // prints totalchickens
console.log(numHens+numRooster);

let score=0;
score += 2;
score -=3;
score *= 2;
score /=1;

score +=1; // incrementing bye one
score -=1; // decrementing by one


score ++; // increment by one
score --; //decrement by one

// preincrement post increment
//i++ executes first then updates
//++i updates first then executes
// same goes with decrement --i i--

// const-- values will remain the same no matter wht 
// true and false ---> boolean values

// in js we can update the values irrespective of the datatype 
let mona=true;
mona=4;
mona="Monika";
console.log(mona)

//naming conventions must be taken care of in js 
//refer mdn docs if  required;














