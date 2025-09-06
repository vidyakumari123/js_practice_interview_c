//function in js
//first class funtion
//a language where function can be treated like
//a variable

function square(num){
return num* num
}
function displaySquare(fn){
console.log("Square is" + fn(5));   
}

displaySquare(square)