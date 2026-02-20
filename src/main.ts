// Task 1
enum DeliveryState {
  Created = 'created',
  OnTheRoad = 'on the road',
  Delivered = 'delivered',
  Canceled = 'canceled',
}

let orderState: DeliveryState;
orderState = DeliveryState.Created;
orderState = DeliveryState.Delivered;
orderState = DeliveryState.Canceled;

// Task 2
interface Order {
  id: number;
  title: string;
  price: number;
  state: DeliveryState;
}

const Order1: Order = {
  id: 1,
  title: 'product',
  price: 120,
  state: DeliveryState.Created,
};

// Task 3
function updateOrderState(order: Order, newStatus: DeliveryState): Order {
  order.state = newStatus;
  return order;
}

// Task 4
interface Box<T> {
  value: T;
  createdAt: Date;
}

const numberBox: Box<number> = {
  value: 42,
  createdAt: new Date(),
};

const stringBox: Box<string> = {
  value: 'abc',
  createdAt: new Date(),
};

interface User {
  id: number;
  name: string;
  email: string;
}

const userBox: Box<User> = {
  value: { id: 1, name: 'Ann', email: 'ann@gmail.com' },
  createdAt: new Date(),
};

// Task 5
function wrapInArray<T>(element: T): T[] {
  return [element];
}

// Task 6
function getItemId<T extends { id: number }>(object: T): number {
  return object.id;
}

//Task 7
function simulateRequest(): Promise<number> {
  return new Promise(resolve => {
    setTimeout(() => {
      const randomNumber = Math.random();
      console.log('Отримане число:', randomNumber); // ← виводимо тут
      resolve(randomNumber);
    }, 1000);
  });
}

// Task 8
async function loadStatistics(): Promise<number> {
  const a = await simulateRequest();
  const b = await simulateRequest();
  return a + b;
}

// Task 9

class Employee {
  name: string;
  salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }

  getInfo(): string {
    return `Працівник: ${this.name}, Зарплата: ${this.salary} грн`;
  }
}

// Task 10
class Developer extends Employee {
  programmingLanguage: string;

  constructor(name: string, salary: number, programmingLanguage: string) {
    super(name, salary);
    this.programmingLanguage = programmingLanguage;
  }
  getInfo(): string {
    return `Працівник: ${this.name}, Зарплата: ${this.salary} грн, Мова програмування: ${this.programmingLanguage}`;
  }
}

// Task 11
interface Payable {
  pay(amount: number): void;
}

class EmployeeWithPayable implements Payable {
  constructor(
    public name: string,
    public salary: number,
  ) {}

  getInfo(): string {
    return `Працівник: ${this.name}, Зарплата: ${this.salary} грн`;
  }

  pay(amount: number): void {
    console.log(` Виплачено ${amount} грн працівнику ${this.name}`);
    console.log(`   Залишок зарплати: ${this.salary - amount} грн`);
  }
}

// Task 12
abstract class Transport {
  constructor(public speed: number) {}

  abstract move(): void;
}

class Car extends Transport {
  constructor(
    speed: number,
    public brand: string,
  ) {
    super(speed);
  }

  move(): void {
    console.log(
      ` Автомобіль ${this.brand} їде зі швидкістю ${this.speed} км/год`,
    );
  }
}

class Bicycle extends Transport {
  constructor(
    speed: number,
    public type: string,
  ) {
    super(speed);
  }

  move(): void {
    console.log(
      `🚲 Велосипед (${this.type}) їде зі швидкістю ${this.speed} км/год`,
    );
  }
}

// Task 13
type ApiResult<T> = {
  data: T;
  success: boolean;
  timestamp: Date;
};

function getUserResult<T>(data: T): ApiResult<T> {
  return {
    data: data,
    success: true,
    timestamp: new Date(),
  };
}
