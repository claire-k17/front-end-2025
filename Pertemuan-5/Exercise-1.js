//Callback function untuk menghitung BMI 
function hitungBMI (berat, tinggi) {
    return berat / (tinggi * tinggi);
} 

//IIFE 
(function(berat, tinggi, callback) {
    let BMI = callback(berat, tinggi);

    console.log('Berat: {berat} kg');
    console.log('Tinggi: {tinggi} m');
    console.log('BMI: {bmi.toFixed(2)}');

    //menentukan kategori BMI 
    if (bmi < 18.5) {
        console.log("Kategori: Kurus");
    } else if (bmi >= 18.5 && bmi <24.9) {
        console.log("Kategori: Normal"); 
    } else if (bmi >= 25 && bmi <29.9) {
        console.log("Kategori: Overweight");
    }else {
        console.log("Kategori: Obesitas");
    } 

})(65, 1.70, hitungBMI);