// Спільний базовий прототип для сутностей онлайн-магазину (Product, Order, Customer)
const shopEntityPrototype = {
  formatPrice(amount) {
    return `${amount.toFixed(2)} грн`;
  },
  printInfo() {
    console.log(this.getInfo());
  },
};

// 1. Product: назва, ціна, категорія
function Product(name, price, category) {
  this.name = name;
  this.price = price;
  this.category = category;
}

// Прототипне наслідування спільних методів
Product.prototype = Object.create(shopEntityPrototype);
Product.prototype.constructor = Product;

Product.prototype.getInfo = function () {
  return `Товар: "${this.name}" | Категорія: ${this.category} | Ціна: ${this.formatPrice(this.price)}`;
};

// 2. Order: список товарів, загальна сума, метод для додавання товару
function Order(id) {
  this.id = id;
  this.products = [];
  this.totalAmount = 0;
}

// Прототипне наслідування спільних методів
Order.prototype = Object.create(shopEntityPrototype);
Order.prototype.constructor = Order;

Order.prototype.addProduct = function (product) {
  if (!(product instanceof Product)) {
    console.warn(`[Order #${this.id}] Додавати можна лише об'єкти типу Product.`);
    return false;
  }

  this.products.push(product);
  this.totalAmount += product.price;

  console.log(`Товар "${product.name}" додано до замовлення #${this.id}. Поточна сума: ${this.formatPrice(this.totalAmount)}.`);
  return true;
};

Order.prototype.getProducts = function () {
  return [...this.products];
};

Order.prototype.getInfo = function () {
  const productNames = this.products.map((p) => p.name).join(", ") || "немає товарів";
  return `Замовлення #${this.id} | Товари: [${productNames}] | Загальна сума: ${this.formatPrice(this.totalAmount)}`;
};

// 3. Customer: ім'я, список замовлень, метод перегляду замовлень
function Customer(name) {
  this.name = name;
  this.orders = [];
}

// Прототипне наслідування спільних методів
Customer.prototype = Object.create(shopEntityPrototype);
Customer.prototype.constructor = Customer;

Customer.prototype.addOrder = function (order) {
  if (!(order instanceof Order)) {
    console.warn(`[Customer "${this.name}"] Додавати можна лише об'єкти типу Order.`);
    return false;
  }

  if (this.orders.includes(order)) {
    console.log(`Замовлення #${order.id} уже закріплене за покупцем "${this.name}".`);
    return false;
  }

  this.orders.push(order);
  console.log(`Покупцю "${this.name}" додано замовлення #${order.id}.`);
  return true;
};

Customer.prototype.viewOrders = function () {
  if (this.orders.length === 0) {
    console.log(`Покупець "${this.name}" ще не зробив жодного замовлення.`);
    return [];
  }

  console.log(`Замовлення покупця "${this.name}":`);
  this.orders.forEach((order) => {
    console.log(`  - ${order.getInfo()}`);
  });

  return [...this.orders];
};

Customer.prototype.getInfo = function () {
  const totalSpent = this.orders.reduce((sum, order) => sum + order.totalAmount, 0);
  return `Покупець: "${this.name}" | Кількість замовлень: ${this.orders.length} | Всього витрачено: ${this.formatPrice(totalSpent)}`;
};

// ==========================================
// Демонстрація роботи програми та тестів
// ==========================================

console.log("=== 1. Створення тестових об'єктів ===");
const laptop = new Product("Ноутбук Lenovo IdeaPad", 24999, "Електроніка");
const mouse = new Product("Бездротова миша Logitech", 1250, "Аксесуари");
const keyboard = new Product("Механічна клавіатура Keychron", 3400, "Аксесуари");
const headphones = new Product("Навушники Sony WH-1000XM5", 13999, "Аудіо");

const order1 = new Order(101);
const order2 = new Order(102);

const customerAndriy = new Customer("Андрій Шевченко");
const customerMaria = new Customer("Марія Бондаренко");

laptop.printInfo();
mouse.printInfo();

console.log("\n=== 2. Додавання товарів у замовлення ===");
order1.addProduct(laptop);
order1.addProduct(mouse);
order1.addProduct("Невалідний товар"); // Перевірка валідації типу

order2.addProduct(keyboard);
order2.addProduct(headphones);

console.log("\n=== 3. Додавання замовлень покупцям ===");
customerAndriy.addOrder(order1);
customerAndriy.addOrder(order2);
customerAndriy.addOrder(order1); // Перевірка захисту від дублікатів

console.log("\n=== 4. Перегляд замовлень покупцями ===");
customerAndriy.viewOrders();
customerMaria.viewOrders(); // Покупець без замовлень

console.log("\n=== 5. Перевірка прототипного наслідування та підсумків ===");
console.log("Чи наслідує Product спільний прототип:", Object.getPrototypeOf(Product.prototype) === shopEntityPrototype);
console.log("Чи наслідує Order спільний прототип:", Object.getPrototypeOf(Order.prototype) === shopEntityPrototype);
console.log("Чи наслідує Customer спільний прототип:", Object.getPrototypeOf(Customer.prototype) === shopEntityPrototype);

order1.printInfo();
customerAndriy.printInfo();