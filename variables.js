

//------------------------------------------------------
console.log("Hello, World!");
//1. var:old way
//scope: var (functional/locally+globally)

var x=10; //global scope
function test(){
    var y=20; //local scope
    
}
console.log(x); //10
var pop="India";
function rel(){
    var top="hello js"
    console.log(top);
}
rel();
console.log(pop); //India
//console.log(top); //error

var x="india"; //re-declaration
x="100";
console.log(x); //india
var g;
console.log(g); //undefined
g=20;
console.log(g); //20
//issue with var
x=5
console.log(x); //5

var a="purvi";
var t=3;
if(t<5){
var a="hello";
}
console.log(a); ////hello
//------------------------------------------------------
//2. let: new way (ES6)
//scope: let (block scope) {}
console.log("let example");
let msg="hello js";
let y=3;
if(y<5){
    
    let msg="hello";
    console.log(msg); //hello
}
console.log(msg); //hello js
//var x=4; //var allows which is a problem
msg="purvi"; //re-declaration not allowed
console.log(msg); //purvi

//const: constant value jsut list final in java
//const: block scope
const pi=3.14;
//pi=3.15; //error
console.log(pi); //3.14

//------------------------------------------------------