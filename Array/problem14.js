// Problem 14 (Level Up ⬆️)
// let arr = [1, 3, 5, 8];
// 👉 Check if any number is even
// ✍️ Your turn:
// Use loop
// Print "Yes" if any even exists, otherwise "No"

let arr = [1, 3, 5, 7, 2];
let isEven = false;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    isEven = true;
    break;
  }
}
console.log(isEven ? "Yes" : "No");
