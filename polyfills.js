//map()

// Array.map((num,i,arr)=>{

// })

// Array.prototype.myMap=function(cb){
//     let temp =[]
//     for (let i = 0;i < this.length; i++){
//         temp.push(cb(this[i],i,this))
//     }
// return temp;
                
//     }

// const nums=[ 1,2,3,4]
// const multiplyThree = nums.myMap((num,i,arr)=>{
//  return num*3 + i
// })
// console.log(multiplyThree);




//FILTER

// Array.prototype.myfilter=function(cb){
//     let temp =[]
//     for (let i = 0;i < this.length; i++){
//         if(cb(this[i],i,this)) temp.push(this[i])
        
//     }
// return temp;
                
//     }
// const nums=[ 1,2,3,4]
// const moreThanTwo = nums.myfilter((num)=>{
//  return num>2
// })
// console.log(moreThanTwo);



//Rduce
//arr.reduce((acc,curr,i,arr)=>{},initialvalue)

// 


//map and for each

const arr=[2,5,3,4,7]

 const mapResult=arr.map((ar)=>{
return ar+2
})
const forEachResult = arr.forEach((ar,i)=>{
   arr [i] =ar+2
})
console.log(mapResult,forEachResult,arr);
