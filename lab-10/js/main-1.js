{
  const input = prompt("Введіть n (натуральне число):");
  if (input !== null) {
    const n = Number(input);

    if (!Number.isInteger(n) || n <= 0) {
      alert("Введіть коректне додатне ціле число.");
    } else {
      let sum = 0;
      const terms = [];

      for (let i = 1; i <= n; i++) {
        sum += 1 / i;
        terms.push(i === 1 ? "1" : `1/${i}`);
      }

      const output = `Ряд: S = ${terms.join(" + ")}\nСума: ${sum}`;
      console.log(output);
      alert(output);
    }
  }
}