let generatePerson = () => {
  let age = 0;
  return {
    name: 'lee',
    incrementAge: () => {
      age++;
      return age;
    }
  };
};
const person1 = generatePerson();
console.log(person1);
console.log(person1.incrementAge());

const counter =(() => {
  let count = 0;
  return () => {
    count++;
    return count;
  };
})();
(function () {
  var count = '2';
})();
counter();

let factorial = (n) => {
  if (n===0)    return 1;
  return n * factorial(n-1);
}
console.log(factorial(3));

let fac = function fact(n) {
  if (n===0)    return 1;
  return n * fact(n-1);
}
console.log(fac(6));

let factoria = (n) =>
n=== 0 ? 1: n * factorial(n-1);

console.log(factorial(3));


const c=()=> {
  return 'kore!';
}
const b=()=> {
  return c();
}
const a=()=> {
  return b();
}
debugger;
a();
