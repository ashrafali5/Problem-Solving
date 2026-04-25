// 🧠 Problem 8 (Level Up ⬆️)
// 👉 Now upgrade this:
// Print numbers from 1 to 20, but:
// If divisible by 3 → "Fizz"
// If divisible by 5 → "Buzz"
// If divisible by both → "FizzBuzz"
// Otherwise print number
// ✍️ Your turn:
// Use loop
// Use conditions carefully (important 👀)

for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else {
    console.log(i);
  }
}
