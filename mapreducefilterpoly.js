//map,filter,reduce

//map()

// const nums=[ 1,2,3,4]
// const multiplyThree = nums.map((num,i,arr)=>{
//  return num*3*i
// })
// console.log(multiplyThree);


//filter()
// const nums=[ 1,2,3,4]
// const moreThanTwo = nums.filter((num)=>{
//  return num>2
// })
// console.log(moreThanTwo);


//Reduce
// const nums=[ 1,2,3,4]
// const sum = nums.reduce((acc,curr,i)=>{
//     return acc + curr
// },0)
// console.log(sum);

//polyfill

Array.prototype.myMap = function(callback) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};m

// Example
let num1 = [1, 2, 3];
let doubled = num1.myMap(n => n * 2);
console.log(doubled); // [2, 4, 6]


Array.prototype.myFilter = function(callback) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

// Example
let num2 = [1, 2, 3, 4];
let evens = nums.myFilter(n => n % 2 === 0);
console.log(evens); // [2, 4]


// Array.prototype.myReduce = function(callback, initialValue) {
//   let acc = initialValue !== undefined ? initialValue : this[0];
//   let start = initialValue !== undefined ? 0 : 1;

//   for (let i = start; i < this.length; i++) {
//     acc = callback(acc, this[i], i, this);
//   }
//   return acc;
// };

// // Example
// let num3 = [1, 2, 3, 4];
// let sum = nums.myReduce((acc, n) => acc + n, 0);
// console.log(sum); // 10

