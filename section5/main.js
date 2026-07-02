console.log(add(1,2));

function add(a, b) {
  return a + b;
}
add(1,2);
console.dir(add)
const newadd = add;
console.log(newadd(1,2));

let a =function a() {}
a = function () {
  return 'hello';
}
console.log(a());

const obj = {
  name: 'oioioi',
  sayHi: function () {
    return 'wwww';
  }
};
console.log(obj.sayHi());


let sayHi = function (name) {
  return `Hi, ${name}!`;
};
sayHi = (name) => {
  return `Hi, ${name}!`;
};
sayHi = name => `Hi, ${name}!`;
sayHi = name => (
  {
    name: name,
  }
);

sayHi = (name, message = `${name}!`) => `Hi, ${message}`;



let sum = (a,b,...nums) => {
  console.log(nums);
  let total = 0;
  for(const num of nums) {
    total += num;
  }
  return total;
};


let genki = (a, b, callback) => {
  let result = a + ' ' + b;
  callback(result);
};
genki('元気', 'ないかも', function show(result) {
  console.log(re);
  console.log(result);
});
