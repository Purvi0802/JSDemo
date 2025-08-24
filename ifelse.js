function checkAge(age){
    if(age>18){
        
        console.log("You can vote");

}
else{
    console.log("You can't vote");
}
}
checkAge(20); //You can vote    
checkAge(10); //You can't vote
//nested if-else
function checkNum(num){
    if(num >0){

console.log("Positive");
    }else if(num <0){

        console.log("Negative");
    }
    else{
        console.log("Zero");
    }
}
 checkNum(10); //Positive
 checkNum(-5); //Negative
 checkNum(0); //Zero
//------------------------------------------------------
console.log("------------------------------------------------------");
let browser="chrome";
if(browser=="chrome"){
    console.log("automate in chrome");
   // break; can use only in loops or switch case
}
 if(browser=="firefox"){
    console.log("automate in firefox");
} if(browser=="safari"){
    console.log("automate in safari");
}else{
    console.log("Please pass the right browser");       
}   