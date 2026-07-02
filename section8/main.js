'use strict';
const intersers = 'intersers'
const person = {
  name: 'lee',
  age: 20,
  greeting: function () { },
  'aaa': true,
  3: 3,
  0: 0,
  1:1,
[intersers]: ['intersers1', 'intersers2']
}
// for (const key in person) {
//  console.log(key);

// }
// for (const key of Object.keys(person)) {
  // console.log(key);
// }
  // console.log(Object.entries(person));

// delete person.age;
// console.log(person);

const name = 'americano';
const size = 350;

const coffee = {
  name,
  size,
  nutritions: {
  calories: 100,
    sugsars: 0,
  },
};
const coffee2 = { ...coffee ,isHot:true , name: 'latte' };
coffee2.nutritions.calories = 200;
// console.log(coffee);
// console.log(coffee2);


const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const obj3 = { a: 3, b: 3, c: 3 };
Object.assign( obj1, obj2, obj3 );
// console.log(obj1);


//分割代入
const book = {
  title: 'JavaScript',
  price: 9.99,
  author: {
    firstName: 'John',
    lastName: 'Doe'
  },
  isbn: '1234567890',
  desripciton: 'A book about JavaScript programming.'
};

const {
  title: bookTitle,
  price: bookPrice,
  author: { firstName, lastName },
  pubkisher = 'あああ',
  ...etc
} = book;
const sayBook = ({
  title: bookTitle,
  price: bookPrice,
  author: { firstName, lastName },
  pubkisher = 'あああ',
  ...etc
}) => {

  // console.log(bookTitle, bookPrice, firstName, lastName, pubkisher, etc);
};
sayBook(book);
//if ('title' in book) {
if(book.title!==undefined){
// console.log(book.title);
}

//le-(global)
//-global object
//-this: global object

//le-(sayThis)
//outerEnv:global
//this:strict ? undefined : global object

//le -(car.changeColor)
//-outerEnv:global
//-this:car アロー関数だとなくなる

//le -(logging)
//-outerEnv:global


//le -(cb)
//-outerEnv(car.changeColor)
//this:strict ? undefined : global object

//console.log(this);
// let sayThis =  () => {
// console.log(this);
// };
// let logging = (cb) => {
//   console.log(cb());
// };
// const car = {
//   color: 'red',
//   sayThis,
//   changeColor (color) {
//     logging (() => {
//       return this.color;
//     });
//     this.color = color;
//   }
// };
// car.changeColor('blue');
// const car2 = { ...car };
// car2.changeColor('blue');
//     const tmpObj = {
//       car,
//     }
//     tmpObj.car.sayThis();

// sayThis = function (a, b) {
//   console.log(this, a, b);
// };
// sayThis = (a,b) => {
//   console.log(this,a,b);
// }
// sayThis.call({hello:'world'},1,2);
// sayThis.apply({hello:'world'},[1,2]);
// sayThis=sayThis.bind({hello:'world'},1,2);
// sayThis.call({hi:'there'},1,2);
// sayThis();


const pastaCalculator = {
  servingSize: 60,
  member: 4,
  //get,setは同じ名前で一つのプロパティ
  // get total() {
  //   return this.servingSize * this.member;
  // },
  // set total(newValue) {
  //   this.member = newValue / this.servingSize;
  // },
};
Object.defineProperty(pastaCalculator, 'total', {
  configurable: true,
  enumerable: true,
  get() {
        return this.servingSize * this.member;

  },
  set(newValue) {
        this.member = newValue / this.servingSize;
  },
  // value: 100,
  // writable: true,
});
//console.log(Object.getOwnPropertyDescriptor(pastaCalculator, 'total'));
// pastaCalculator.total = 600;
// console.log(pastaCalculator.total);
// console.log(pastaCalculator.member);
// for (const key in pastaCalculator) {
//   console.log(key);
// };
const blog = {
  title: 'JavaScript',
  author: 'John Doe',
};
//プロパティの追加ができない
//Object.preventExtensions(blog);
//プロパティの追加、削除ができない
// Object.seal(blog);
//プロパティの追加、削除、変更ができない
Object.freeze(blog);
// console.log(Object.getOwnPropertyDescriptor(blog, 'title'));
console.log(Object.isSealed(blog));
console.log(Object.isFrozen(blog));
blog.hello='world';
const production = {
  car: {
    speed: 50,
    run: function() {
      console.log(this.speed);
    }
  }
};

production.car.run(); // 出力：50

const obj = {
  name: 'Object',
  getName: function() {
    return this.name;
  }
};
const boundFunc = obj.getName.bind(obj);
console.log(boundFunc()); // 'Object'
const anotherFunc = obj.getName;
console.log(anotherFunc()); // undefined
