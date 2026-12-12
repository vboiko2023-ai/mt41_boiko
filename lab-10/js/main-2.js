const secret = Math.floor(Math.random() * 20) + 1;
let attempts = 0;

while (true) {
  const input = prompt("Вгадайте число від 1 до 20:");
  if (input === null) {
    alert("Гру завершено.");
    break;
  }

  const guess = Number(input);
  if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
    alert("Введіть ціле число від 1 до 20.");
    continue;
  }

  attempts++;

  if (guess < secret) {
    alert("більше");
  } else if (guess > secret) {
    alert("менше");
  } else {
    alert(`Вітаю! Ви вгадали число ${secret} за спроб: ${attempts}.`);
    break;
  }
}