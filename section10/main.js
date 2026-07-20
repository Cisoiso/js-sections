
let arrayLikeObject = {
  0: 'apple',
  1: 'banana',
  length: 2,
};
arrayLikeObject.__proto__ = Array.prototype;
let fruits = ['apple', 'banana'];
fruits[2] = 'grape';
fruits[10] = 'orange'
delete fruits[10];
fruits.length = 2;

fruits = ['apple', , 'banana', , , 'grape'];
for (const fruit of fruits) {
  // console.log(fruit);
}
fruits = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

fruits = new Array('apple', 'banana', 'grape');
fruits = new Array(1, 2, 3);
fruits = new Array(5);
fruits = new Array('hello');
fruits = Array('apple', 'banana', 'grape');
fruits = Array(1, 2, 3);
fruits = Array(5);
fruits = Array('hello');
fruits = Array.of('apple', 'banana', 'grape');
fruits = Array.of(1, 2, 3);
fruits = Array.of(5);
fruits = Array.of('hello');

fruits = ['apple', 'banana', 'grape'];
const newFruits = [...fruits, 'mango'];
fruits.push('orange');
let sum = (...nums) => {
  console.log(nums);
};
let nums = [1, 2, 3, 4]
// sum(...nums);
// console.log(newFruits, fruits);

const oca = [
  'oca',
  20,
  ,
  ['music', 'travel'],
  { first: 'oca', last: 'pi' },
  'tokyo',
  'sayhi',
];
let [
  ,
  ,
  gender = 'man',
  [music, travel],
  { first: firstName },
  // email = 'test@test.com',
  ...rest//最後に書く
] = oca;
const sayOca = ([
  ,
  ,
  gender = 'man',
  [music, travel],
  { first: firstName },
  // email = 'test@test.com',
  ...rest//最後に書く
]) => {
  console.log(gender, music, travel, firstName, /*email,*/ rest);
}
// sayOca(oca);
// let name;
// [name] = oca;//name=oca[0]
let user = {};
[user.name] = oca;//user.name=oca[0]
let userObject = { name: 'oca', age: 20 };
let name;
({ name } = userObject);
console.log(name);


for (const [key, value] of Object.entries(userObject)) {
  // console.log(key, value);
}

let items = [0, 1, 2];
items.push(3, 4);
items.pop();
items.unshift(-1)
items.shift()

arrayLikeObject = {
  0: 0,
  1: 1,
  2: 2,
  3: 3,
  length: 4,
};
arrayLikeObject.__proto__[1]=1;
// Array.prototype.unshift.call(arrayLikeObject,-1);
const realArray=Array.from(arrayLikeObject);
// console.log(realArray,arrayLikeObject);

items=[0,1,2];  
items.splice(1,1);
console.log(items);

items=[0,1,2,3,4];
items.fill(0);  
items.fill(1,2,4);  
console.log(items);

items=[0,1,2,3,4];
items.copyWithin(0,4,2);  
console.log(items);

items=[0,1,2,3,4];
items.reverse();  
console.log(items);

items=[10,0,1,2,undefined];
items.sort((a,b)=>{
  console.log(a,b)
  return a-b;
});  
// console.log(items);

items=[0,1,2,3,4];
let result =  items.slice(2,4);
console.log(result);

items=[0,1,2];
result =  items.concat(3,4,"www");
console.log(result);

items=['a','b','c'];
result =  items.join();
console.log(result);

items=['apple','banana','grape','banana',5];
result =  items.indexOf('5');
result =  items.lastIndexOf('banana');
result =  items.includes('banana',4);
console.log(result);

items=[9,8,7];
result =  items.map((item,index,array)=>{
  console.log(item,index,array);
return item*10;
});
console.log(result);

items=[0,[2,[3,[4]]]];
result =  items.flat(3);
console.log(result);
items=[0,1,2];
result=items.map((item)=>[item,item*10]);
result =items.flatMap((item)=>[item,item*10]);

items=[0,1,2,,,3,4,5,6];
result =  items.filter((item)=>{
  return item %2===0;
});

items=[1,2,3];
result=items.reduce((previousItem,item)=>{
  return previousItem+item;
});
console.log(result);