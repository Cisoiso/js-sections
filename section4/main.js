// let ok = true;
// let maybe = false;
// if (ok) {
//   console.log("It's ok!");
// } else if (maybe) {
//   console.log("It's maybe!");
// } else {
//   console.log("no");
// }

// ok = 1 === 1;
// ok = 'hello' === 'hello';
// ok = 1 !== 2;
// ok = 1 == 1;


// ok = 100;
// if (ok) {
//   console.log("It's ok!");
// } else {
//   console.log("no");
// }

// ok = true && false;
// ok = true || false;    
// console.log(ok);


// {
//   const hello = 'hello';
//   {
//     const hello = 'hello2';
//   }

// }
// ok = 'hello';
// ok = ok ? 'OK' : 'No';
// console.log(ok);


// function name(params) {
//   switch (params) {
//     case 'hello':
//       console.log('hello');
//       break;
//     case 'hello2':
//     case 'hi':
//       console.log(`${params}`);
//       break;
//     default:
//       console.log('no');
//   }
//   // if (params === 'hello') {
//   //   console.log('hello');
//   // } else if (params === 'hi') {
//   //   console.log('hi');
//   // } else {
//   //   console.log('no');
//   // }
// }
// name('hello2');

// let count = 0;
// while (count < 10) {
//   console.log(count);
//   count++;
// }

// let count2 = 0;
// do {
//   console.log('dowhile'+count2);
//   count2++;
// }
// while (count2 < 10);

// for (let count3=0; count3<10;count3++){
//   console.log(count3);
// }

// let a = 'a', b = 'b';
// for (let count3=0,i=0; count3<10;count3++,i++){
//   console.log(count3,i);
// }

// const fruits = ['apple', 'banana', 'orange', 'mango'];
// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }

// for (const fruit of fruits) {
//   console.log(fruit);
// }
// const coffee = {
//   name: 'americano',
//   size: 'medium',
//   isHot: true,
// };
// for (const key in coffee) {
//   console.log(key);
//   console.log(coffee[key]);
//   if (key === 'size') {
//     console.log('break');
//     continue
//   }
// }

// hello: {
//   break hello;
// }


function log() {
  try {
    console.log('try');
    console.log(hello);
  } catch (error){
    console.log('catch', error);
    } finally {
      console.log('finally');
      return 'fi';
    }
}
console.log(log());
