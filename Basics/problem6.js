// 🔥 Problem 6
// 👉 Check if n = 7 is Prime or Not
// ✍️ Your task:
// Use loop
// Check divisibility
// Print "Prime" or "Not Prime"

let n = 43;
let isPrime = true;
for (let i = 2; i < n; i++) {
  if (n % i === 0) {
    isPrime = false;
    break;
  }
}
console.log(isPrime && n > 1 ? "Prime number" : "Not a Prime number");
