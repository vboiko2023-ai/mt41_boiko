function testScope() {
  if (true) {
    var x = 5;
    let y = 10;
    const z = 15;
  }

  console.log(x);
  console.log(y);
  console.log(z);
}
testScope();