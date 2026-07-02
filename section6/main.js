'use strict';
var hello = 'hello';
var hello = 'hello2';
{}
var apple = 'apple';
globalThis.banana = 'banana';
// grape = 'grape';
console.log(apple);


const coffee = {
  name: 'coffee'
}
const coffee2 = coffee;
coffee2.name = 'americano';
const coffee3 = {
  name: 'coffee'
};
console.log(coffee===coffee2);
console.log(coffee===coffee3);
