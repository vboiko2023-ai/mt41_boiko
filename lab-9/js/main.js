console.log(a); // Виведе: undefined. Змінна var піднімається на початок області видимості та одразу ініціалізується значенням undefined.
var a = 10; // Тут змінній a присвоюється значення 10.

console.log(b); // Викине ReferenceError: Cannot access 'b' before initialization. let піднімається, але до рядка оголошення перебуває у TDZ.
let b = 20; // Кінець TDZ для b, присвоюється значення 20.

console.log(c); // Викине ReferenceError: Cannot access 'c' before initialization. const також піднімається і до оголошення знаходиться у TDZ.
const c = 30; // Кінець TDZ для c, присвоюється значення 30.