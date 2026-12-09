function testScope() {
  if (true) {
    var x = 5;   // var має функціональну область видимості — буде доступна у всій функції testScope().
    let y = 10;  // let має блочну область видимості — існує лише всередині фігурних дужок блоку if.
    const z = 15; // const також має блочну область видимості — існує лише всередині блоку if.
  }

  console.log(x); // Виведе: 5, оскільки var не обмежена блоком if.
  console.log(y); // Викине ReferenceError: y is not defined — змінна y вийшла за межі блоку if.
  console.log(z); // Викине ReferenceError: z is not defined — змінна z вийшла за межі блоку if.
}
testScope();