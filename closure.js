//function that references variables in the outer scope from its inner scope

//lexical scope =refers to current context of your code

// var name ="vidya"

// //global scope
// function local(){
//     //local scope
//     console.log(name);
    
// }
// local()

//global scope
function subscribe(){
    var name ="vidya"
//innner scope2
    function displayName(){
        //inner scope
        alert(name)
    }
    displayName()
}
subscribe()



function createBase(num){
    return function(innerNum){
        console.log(innerNum + num);
    }
}
var addSix = createBase(6)
addSix(10)
addSix(21)