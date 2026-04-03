//1-masala Person Greeting
/*
class Person {
constructor (name, age){
  this.name = name;
  this.age = age;
}
greet(){
  return "My name is " + this.name + " and I am " + this.age + " years old"
}
} 
*/

//2-masala Bank Account
/*

class BankAccount {
  constructor() {
    this.balance = 0;
  }

  deposit(amount) {
    this.balance += amount;
    return this.balance;
  }

  withdraw(amount) {
    if (this.balance >= amount) {
      this.balance -= amount;
    }
    return this.balance;
  }
}

*/

//3-masala Rectangle Area and Perimeter
/*
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  perimeter() {
    return 2 * (this.width + this.height);
  }

  area() {
    return this.width * this.height;
  }
}
*/

// 4-task Student Average Grade
/*

class Student {
  constructor(name, id, grades) {
    this.name = name;
    this.id = id;
    this.grades = grades;
  }

  calculateAverage() {
    let sum = 0;

    for (let i = 0; i < this.grades.length; i++) {
      sum += this.grades[i];
    }

    return sum / this.grades.length;
  }
}


*/

// 5-task  Circle
/*



*/

// 6-task

/*

*/

//7-task 
/*
class Order {
  constructor() {
    this.items = {};
  }

  addItem(item, quantity) {
    if (this.items[item]) {
      this.items[item] += quantity;
    } else {
      this.items[item] = quantity;
    }
  }

  removeItem(item) {
    delete this.items[item];
  }

  calculateTotal() {
    let total = 0;

    for (let key in this.items) {
      total += this.items[key];
    }

    return total;
  }
}
*/

// 8-task

/*
class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    return a / b;
  }
}
*/