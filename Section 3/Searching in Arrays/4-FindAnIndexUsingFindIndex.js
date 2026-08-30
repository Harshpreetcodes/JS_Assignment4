let arr = 
[
    { name: "Rahul", age: 20 }, 
    { name: "Priya", age: 22 } 
]
let result = arr.findIndex(user => user.name === "Priya");
console.log(result);