// const obj = {
//   a: 1,
//   b: 2
// }
// obj.__proto__ = {
//   c: 3,
// };
// Object.setPrototypeOf(obj, {
//   c: 3,
// });
const obj = Object.create({ c: 3, 1: 4 });

obj.a = 1;
obj.b = 2;
obj.__proto__ = "hello";
// console.log(Object.getPrototypeOf(obj));
// console.log(obj);
// console.log(Object.getOwnPropertyNames(obj));
for (const key in obj) {
  // console.log(key);
}
for (const key of Object.keys(obj)) {
  // console.log(key);
}

// const user1 = {
//   name: 'zhangsan',
//   age: 20,
//   greeting() {

//   },
// };
// const user2 = {
//   name: 'tlisi',
//   age: 25,
//   greeting() {

//   },
// };
// const user3 = {
//   name: 'alisi',
//   age: 30,
//   greeting() {

//   },
// };

const userPrototype = {
  greeting() {
    return `hello, my name is ${this.name}, I'm ${this.age} years old.`;
  },
};
const UserFactory = (name, age) => {
  const user = Object.create(userPrototype);
  user.name = name;
  user.age = age;
  return user;
};
// const user1 = UserFactory('zhangsan', 20);
// const user2 = UserFactory('lisi', 25);
// const user3 = UserFactory('alisi', 30);

const UserConstructor = function (name, age) {
  // this = Objdect.create(UserConstructor.prototype);
  //new.target=UserConstructor 必ず関数内で使用、アロー関数でも使えない
  // if (new.target === undefined) {
  // return new UserConstructor(name, age);
  // console.log(new.target);
  this.name = name;
  this.age = age;
  return "hello";
  // this.greeting = greeting;
};
UserConstructor.prototype.greeting = function () {
  return `hello, my name is ${this.name}, I'm ${this.age} years old.`;
};

// const user1 = new UserConstructor('zhangsan', 20);
// const user2 = new UserConstructor('lisi', 25);
// const user3 = new UserConstructor('alisi', 30);
// console.log(user1);
// console.log(user2);
// console.log(user3);
// console.dir(UserConstructor)
let o = new Object({ hi: "hello" });
Object.prototype.hi = "hello";
const a = new Array(1, 2, 3);
const b = new Function("a", "b", "return a + b");

// console.log(o);
// console.log(a);
// console.log(b(5, 7));

o = {
  a: 1,
};
// console.log(o);
//プロトタイプ見ないよ
// console.log(o.hasOwnProperty('a'));
//上記と同じ　オブジェクトの中のaを見てる
// console.log(Object.prototype.hasOwnProperty.call(o, 'a'));
// console.log(Object.hasOwn(o, 'a'));
//プロトタイプまで見るよ
// console.log('a' in o);

//クラス構文=内部的には関数コンストラクタとプロトタイプを使っている自動的にストリクトモード
class User {
  static #id = 120;
  birthday = "1999 / 7 / 12";
  static #age = 50;
  constructor(name, age) {
    this.name = name;
  }
  greeting(user) {
    console.log(user.#age);
  }
  #post(newValue) { }
  get age() {
    return this.#age;
  }
}
// User.prototype.getage = function () {
//   return this.#age;
// }
//GlobalオブジェクトのUserにidプロパティが追加される
// User.id = this;
//newで呼び出さないとエラーになる
const user1 = new User("zhangsan", 20);
// user1.greeting(User);
// class Person {
//   #age = 10;
// }
// user1.greeting(new Person("lisi", 25));



const AnimalConstructor = function (age) {
  this.age = age;
};
AnimalConstructor.prototype.eat = function () {
};
const BirdConstructor = function (name, age) {
  AnimalConstructor.call(this, 10);
  this.name = name;
};
BirdConstructor.prototype.fly = function () { };
BirdConstructor.__proto__ = AnimalConstructor;
BirdConstructor.prototype.__proto__ = AnimalConstructor.prototype;
const birdConstructor = new BirdConstructor("tori", 10);
//console.log(birdConstructor);

// class Animal {
//   #age = 0;
//   constructor(age) {
//     // this = Object.create(Bird.prototype);
//     //this.age = age;
//   }
//   eat() {
//     console.log('eat Animal')

//   }
// }
// //Bird.__proto__ = Animal.;
// //Bird.prototype.__proto__ = Animal.prototype;
// //[[constructorKind]]:"derived"
// class Bird extends (Animal) {
//   name = "bird";
//   constructor(age, name) {
//     super(age);
//     this.name = name;
//   }
//   eat() {
//     // [[Homeobject]]:Bird.prototype
//     super.eat();
//     console.log('eat Bird')
//   }
//   static fly() {
//     // [[Homeobject]]:Bird
//     console.log('fly')
//   }
// }
// const bird = new Bird(3, "Eagle");
// console.log(bird)
// bird.eat();


// const animalObj = {
//   age: 0,
//   eat() {
//     // [[Homeobject]]:animalObj
//     console.log('eat from animal obj')
//     console.log(this.age);
//   },
// }
// const bridObj = {
//   age: 1,
//   eat() {
//     // [[Homeobject]]:bridObj
//     // bridObj.__proto__.eat.call(this)
//     super.eat();
//     console.log('eat from brid obj')
//     console.log(this.age);
//     //super.name = 'tori';
//   }
// }

// const swallowObj = {
//   age: 2,
//   eat() {
//     // [[Homeobject]]: swallowObj
//     // swallowObj.__proto__.eat.call(this)
//     super.eat();
//     console.log('eat from swallow obj')
//     console.log(this.age);
//   }
// }

// bridObj.__proto__ = animalObj;
// swallowObj.__proto__ = bridObj;
// const personObj = {
//   age: 10,
//   eat: swallowObj.eat,
// };
// personObj.eat();
// const tmpFunc = swallowObj.eat;
// tmpFunc();
// swallowObj.eat();

class Animal {
  #age = 0;
  constructor(age) {
    // this = Object.create(Bird.prototype);
    this.age = age;
  }
  eat() {
    console.log('eat Animal')
  }
}

class Bird {
  name = "bird";
  constructor(age, name) {
    this.animal = new Animal(age)
    this.name = name;
  }
  eat() {
    this.animal.eat();
    console.log('eat Bird')
  }
  static fly() {
    console.log('fly');
  }
}
const bird = new Bird(3, "Eagle");
console.log(bird.animal.age)
bird.eat();


class Car { }
const car = new Car()
class Taxi extends Car { }
const taxi = new Taxi();
const prius = Object.create(Car.prototype)

//Car.prototype===taxi.__proto__
//Car.prototype===taxi.__proto__.__proto__
console.log(prius instanceof Car)
console.log(Car.prototype.isPrototypeOf(prius))
console.log(Object.prototype.isPrototypeOf.call(Car.prototype, prius))


class test {
  greeting() { console.log("hello") }
}

const test1 = new test();

// test1自身が持っているもの
console.log(test1)
// → { }  greetingは持っていない！

// でも呼べる
test1.greeting()  // ✅ hello
// → 「自分にない → 本棚（prototype）を見に行く → あった！」
