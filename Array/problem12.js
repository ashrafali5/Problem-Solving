// Problem 12 (Level Up ⬆️)
// let arr = [1, 2, 3, 4, 5];
// 👉 Find sum of all elements
// ✍️ Your turn:
// Use loop
// Then I’ll show method for this type

let arr = [1, 2, 3, 4, 5];
// let sum = 0;
// for (let i = 0; i < arr.length; i++) {
//   sum += arr[i];
// }
// console.log(sum);

// pre-built method
const sum = arr.reduce((acc, val) => acc + val, 0);
console.log(sum);
