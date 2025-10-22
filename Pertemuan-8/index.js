// //String Literal, Arrow Function, Default Parameter
// //1. String Leteral
// let fullName = "John Doe";
// let age = 30;
// let address = "Manado";

// //Halo, nama saya John Doe, umur saya 30 tahun 
// //dan saya tiggal di Manado

// let kalimat = 
//   "Halo, nama saya " +
//   fullName +
//   ", umur saya " +
//   age+
//   " tahun dan saya tinggal di " +
//   address;
//   console.log(kalimat);

//   let kalimat2 = `Halo, nama saya ${fullName}, umur saya ${age}, tahun dan saya tinggal di ${address}`;
//   //let kalimat2 = `Halo, nama saya ${fullName}, umur saya ${age + 1}, tahun dan saya tinggal di ${address}`;
//   console.log(kalimat2);

//   //2. Arrow function
//   function sayGreetings (fullName) {
//     return `Hi, my name is ${fullName}`;
//   }
//   console.log(sayGreetings("John Doe"));

//   const sayGreetings2 =  (fullName) => `Hi, my name is ${fullName}`;
//   console.log(sayGreetings2("John Doe"));

//   //Arrow Function pada IIFE
//   let output1 = ( () => `Helo`)();
//   console.log(output1);

//   //Arrow Function pada Callback
//   let numbers = [1, 2, 3, 4, 5];
//   let output2 = numbers.map((item) => item + 2);
//   console.log(output2);

  //3. Default Parameter
// const sayGreetings = (fullName, age, address) => {
//      if (fullName === undefined) {
//          fullName = "John";
//      }
//      if (age === undefined) {
//         age = 30;
//      }
//      if (address === undefined) {
//         address = "Manado";
//      }
//      return `Halo, nama saya ${fullName}, umur saya ${age}, tahun dan saya tinggal di ${address}`;
//    };

//    console.log(sayGreetings());

const sayGreetings = (fullName = "John", age = 30, address = "Manado") =>
    `Halo, nama saya ${fullName}, umur saya ${age} tahun dan saya tinggal di ${address}`;

console.log(sayGreetings()); 