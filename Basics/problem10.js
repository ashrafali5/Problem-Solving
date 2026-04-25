// Problem 10
// 👉 Count numbers from 1 to 50 divisible by 3

let num = 0;

for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0) {
    num++
  }
}
console.log(num);