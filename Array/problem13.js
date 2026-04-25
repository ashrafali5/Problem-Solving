// Problem 13
// let arr = [2, 4, 6, 8];
// 👉 Check if all numbers are even
// ✍️ Your turn:
// Use loop
// Print "Yes" or "No"

let arr = [2, 4, 6, 8];
// let isAllEven = true;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] % 2 !== 0) {
//     isAllEven = false;
//     break;
//   }
// }

// if (isAllEven) {
//   console.log("yes");
// } else {
//   console.log("no");
// }

//pre-built Method

const result = arr.every((num) => num % 2 === 0);
console.log(result ? "Yes" : "No");
