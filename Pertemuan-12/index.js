//Asyncronous JavaScript

//Syncronous -> single thread -> bloking 
// console.log("Proses 1");
// console.log("Proses 2");
// console.log("Proses 3"); //Proses yang memakan waktu yang lama 
// console.log("Proses 4");

//Asyncronous -> multi thread -> non blocking 
//1. Paralel
// setTimeout(() =>{
//     console.log("proses 1");
// }, 4000);
// setTimeout(() =>{
//     console.log("proses 2");
// }, 2000);
// setTimeout(() =>{
//     console.log("proses 3");
// }, 5000); 
// setTimeout(() =>{
//     console.log("proses 4");
// }, 1000);

//2. Concurrent
// setTimeout(() =>{
//     console.log("proses 1");
//     setTimeout(() =>{
//       console.log("proses 2");
//       setTimeout(() =>{
//         console.log("proses 3");
//         setTimeout(() =>{
//           console.log("proses 4");
//         }, 4000);
//     }, 4000);
//   }, 4000);
// }, 4000);










//Promise
let condition = true;
const newPromise =  new Promise((resolve, reject) => {
    if (condition) {
        resolve("Berhasil");
    } else{
        reject("Gagal");
    }
});

//Cara menggunakan Promise
//1. then - catch
newPromise
    .then((result) => `${result} !!!`) //Proses 1
    .then((result2) => console.log(result2)) //Proses 2
    .catch((error) => console.log(error));

//2. async/await
//Buat didalam fungsi

const getData = async () => {
  try {
    const result = await newPromise;
    console.log(result);
  } catch (error) {
    console.log(error);
  }
};
getData;

//Get data dari API menggunakan fetch
fetch("https://jsonplaceholder.typicode.com/users")
  .then((result) => result.json())
  .then((json) => console.log(json));

  //Mini Exercise
  //Ubah then-catch diatas dengan menggunakan async/await
  //dan tampilkan field name saja 

  const getUsers = async () => {
    const result = await fetch("https://jsonplaceholder.typicode.com/users"); //Proses 1
    const json = await result.json(); //Proses 2
    json.forEach(({name}) => console.log(name));
  };
  getUsers();
