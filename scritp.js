function calculateBMI(){

let weight =
document.getElementById("weight").value;

let height =
document.getElementById("height").value/100;

if(weight==="" || height===""){
document.getElementById("result").innerHTML=
"Please Enter Values";
return;
}

let bmi =
(weight/(height*height)).toFixed(2);

let status="";

if(bmi<18.5){
status="Underweight";
}
else if(bmi<25){
status="Normal";
}
else if(bmi<30){
status="Overweight";
}
else{
status="Obese";
}

document.getElementById("result").innerHTML =
"Your BMI is " + bmi + " (" + status + ")";
}

function sendMessage(){
alert("Thank You! Message Sent Successfully.");
}