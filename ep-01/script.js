//Templete literals

const age = 23;
const fullName = "Muhammad Zubair Jawed";

console.log(`this is ${fullName} and I'm ${age}`);

//Destructuring in object and array

const arr = [1,2,3,4,5];
console.log(arr[3]);

//destructuring in array 
const [a,b,c,d,e] = arr
console.log(a);

//destructuring in objects 
const person = {
  name: "noushin",
  age: 21,
  gender: "female",
  location: "karachi"
}
//dot notation
console.log(person.name);

//bracket notation
console.log(person["age"]);

//destructuring 
const {gender, place} = person
console.log(gender, place);

//spreed operator the make dublicate of array or object
const arr1 = [1,2,3];
const dublicateArr = [...arr1, 4,5,6 , "Zubair" , "jawed"]
console.log(dublicateArr);

//Merge 2 arrays
const num1 = [1,2,3,4,5]
const num2 = [6,7,8,9,10]
const result = [...num1, num2]
console.log(result);

//spreed operator in object
const obj = {
  a:1,
  b:2
};
const obj1 = {
  a: "hello",
  b: "developers"
}
const result1 = {...obj, obj1}
console.log(result1);

// function + spreed operator
function sum(...numbers){
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
return sum;
}

console.log(sum(1,2,3,4,5,));

//function declaration
function sum(a,b){
 console.log(a+b);
}
sum(1,32)

//Assigning A function into a variable is called Function Ex[ression.

let newFun = function sum(a,b){
 console.log(a+b);
}
newFun(2,3)

//callBack function
const message = function(callBack){
  console.log('Are you ready');
  setTimeout(function(){
callBack();
}, 3000);
}

const callBack = function(){
console.log('Yes i am ready');
}
message(callBack);

//higher order function
let radius = [1,2,3,4]
const calculate = function(radiusArray, formula){
const result = [];
for (let i = 0; i < radiusArray.length; i++) {
  const a = formula(radiusArray[i]);
  result.push(a);
}
return  result;
}
console.log(calculate(radius, formulaOfArea));
console.log(calculate(radius, formulaOfCircumference));


function formulaOfArea (r) {
return Math.PI * r * r;
}

function formulaOfCircumference(r){
return 2 * Math.PI * 2;
}

//Arrow function

const multiply = (num1,num2) => num1 * num2

console.log(multiply(2,3));

//Array (map, filter, reduce)
const array = [10,20,30,40,50]
console.log(array)
//Map
const newArrray = array.map(function(element) {
  return element *2
})
console.log(newArrray);

//Filter
const arrayfilter = [10,20,30,40,50]
const newArrrayFilter = arrayfilter.filter((element) => {
return element >= 30;
})
console.log(newArrrayFilter);

//reduce
const arrayReduce = [10,20,30,40,50]
const newArrayReduce = arrayReduce.reduce((defualtValue, element) => {
  return defualtValue + element;
}, )
console.log(newArrayReduce);

//Asynchronous Javascript
const githubAPI = "https://api.github.com/users/mzubairjawed";

const fetchData = async () => {
  const res = await fetch(githubAPI);
  const jsonData = await res.json()
  console.log(jsonData.bio);
  
  console.log('ZubairJAwed');
}
fetchData();








