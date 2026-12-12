
const n = Number(prompt("Введіть розмір n (наприклад, 3):"));

if (!Number.isInteger(n) || n <= 0) {
  alert("Введіть коректне додатне ціле число.");
} else {
  let result = "";

  for (let i = 1; i <= n; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) line += j;
    for (let j = i - 1; j >= 1; j--) line += j;
    result += line + "\n";
  }

  for (let i = n - 1; i >= 1; i--) {
    let line = "";
    for (let j = 1; j <= i; j++) line += j;
    for (let j = i - 1; j >= 1; j--) line += j;
    result += line + "\n";
  }

  console.log(result);
  alert(result);
}