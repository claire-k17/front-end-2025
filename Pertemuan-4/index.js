//JavaScript Function
//Cara 1. Function declaration
// function greetings(){
//     console.log("Hello World")
// }
// greetings() //call function
// //Cara 2. Function expression
// const greetings2 = function (){
//     console.log("Hello World")
// }
// greetings2() 

//Function with input (argument & parameter)
//and output (retun value)

//Cara 1. 
//                 Parameter
// function greetings(FullName){
//     return "Hello " + fullName
// }
// //                 argument
// let output = greetings("John Doe")
// console.log(output)

// //Cara 2. 
// const greetings2 = function(fullName){
//     return "Hello " + fullName
// }

// let output2 = greetings2("John Doe")
// console.log(output2) 

//Global, Local, Block Scope Variable
let x = 10 //Global Variable 
console.log(x) //10
function func1(){
    let y = 20 //Local Variable
    console.log (x) //10
    console.log (y) //20
    if(true){
        console.log(x) //10
        console.log(y) //20
    }
}
console.log(y) //ERROR
func1()

//Mini Exercise 
//Modifikasi mini exercise terakhir tentang menghitung BMI
//dengan menggunakan function dimana berat & tinggi 
//sebagai argument (input) dan BMI sebagai output
function calculateBMI(berat, tinggi){

}

let output = calculateBMI(90, 1.7)
console.log(output)

//Pelajari dirumah tentang IIFE & callback funtion 