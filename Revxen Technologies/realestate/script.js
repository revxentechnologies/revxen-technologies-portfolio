// ==============================
// MORTGAGE CALCULATOR (DEMO)
// ==============================

const calculate=document.getElementById("calculate");

if(calculate){

calculate.addEventListener("click",()=>{

const loan=parseFloat(document.getElementById("loan").value);

const years=parseFloat(document.getElementById("years").value);

const payment=document.getElementById("payment");

if(!loan||!years){

payment.innerHTML="Please enter valid values.";

return;

}

const monthly=(loan/(years*12)).toFixed(2);

payment.innerHTML=`Estimated Monthly Payment: $${monthly}`;

});

}