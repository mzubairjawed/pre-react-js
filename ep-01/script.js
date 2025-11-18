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



