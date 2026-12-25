//string of characters
let username="Monika";
let num="23";
let NUM=23;
//both the 23 are different one is string and the other one in Number
let quote='you had me at "hello"';
//let suvichar="good morning "gukuldham"";
// use single qoutes if the sentence contains double qoutes already

//strings are the only things which are indexed in js

let animal="elephant";
console.log(animal[2]);
//this way we can acess the the character at the given index number
animal.length; // gives the length of the given variable 
// we can directly acess the length as well
console.log("monika".length);

console.log("lol"+"lol");
// this will concatenate the strings and give us lolol

let firstName="monika";
let LastName="verma";
console.log(firstName+LastName);// this will give me monikaverma 
//but i do want space in between my name
console.log(firstName+ " " + LastName);// monika verma 
//i can not change a string i can not update one character at a tiime in js

// string methods -- built in actions in the strings

// MDN DOCS contains all sorts of methods we can perform on a string
// length is property and not a method 
// method contains parenthesis

let msg=" hi i dont wanna talk to you dont you understand";
console.log(msg.toLocaleUpperCase());
// output will be : HI I DONT WANNA TALK TO YOU DONT YOU UNDERSTAND
// THIS IS  non-destructive method the original string has not be tampered
// is made a copy and capitalized the string

//trim=removes all the white spaces
// basically removes all non-required spaces in a sentence
let greeting="   hi good morning";
console.log(greeting.trim().toLocaleUpperCase());
//output will be : HI GOOD MORNING with no white space

// thing.method(arg)
// some methods accept arguments that modify their behaviour 
// think of them as inputs that we can pass in
//we pass these arguments inside of the parentheses

//indexOf
"haha that is so funny!".indexOf('h');//0
// the first occurence of h is at zeroth index
"haha that is no so funny!".indexOf('$');//-1
// gives -1 because there is no occurence of $ in the entire sentence

//Slice --> this can accept more than one arguements
"haha that is so funny!".slice(5);//that is so funny
"haha that is so funny!".slice(5,9);// that

// replace

let annoyingLaugh = 'teehee so funny! teehee!';
annoyingLaugh.replace('teehee', 'haha')// 'haha so funny! teehee!'
// it only replaces the first instance








