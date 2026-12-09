const person = {
  name: "John",
  age: 30
}; // const фіксує посилання на об'єкт у пам'яті, а не незмінність самого об'єкта.

person.age = 31;          // Спрацює: змінюється властивість усередині об'єкта, посилання не змінюється.
person.city = "New York"; // Спрацює: додається нова властивість до існуючого об'єкта.

console.log(person); // Виведе: { name: "John", age: 31, city: "New York" }.

person = { name: "Alice", age: 25 }; // НЕ спрацює: викине TypeError: Assignment to constant variable, бо спроба перезаписати саму const-змінну новим посиланням.
