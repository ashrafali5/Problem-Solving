// Problem 11 (ARRAY START 🚀)
// let arr = [1, 2, 3, 4, 5, 6];
// 👉 Print only even numbers
// ✍️ Your task:
// Use loop
// Access array elements

let arr = [1, 2, 3, 4, 5, 6];

// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] % 2 === 0) {
//     console.log(arr[i]);
//   }
// }

//filtering method
const even = arr.filter((num) => num % 2 === 0);
console.log(even);
