const nums = [5, 2, 9, 1, 6];

nums.sort((a, b) => a - b); // صعودی
console.log(nums); // [1, 2, 5, 6, 9]

nums.sort((a, b) => b - a); // نزولی
console.log(nums); // [9, 6, 5, 2, 1]



const arr = [1, 2, 3];
arr.reverse();
console.log(arr); // [3, 2, 1]


const fruits = ["apple", "banana", "orange"];
fruits.splice(1, 1); // حذف 1 آیتم از index 1
console.log(fruits); // ["apple", "orange"]

fruits.splice(1, 0, "grape"); // افزودن "grape" در index 1
console.log(fruits); // ["apple", "grape", "orange"]



const colors = ["red", "green", "blue", "yellow"];
const warmColors = colors.slice(0, 2); // از ایندکس 0 تا 2 (غیرشامل)
console.log(warmColors); // ["red", "green"]
