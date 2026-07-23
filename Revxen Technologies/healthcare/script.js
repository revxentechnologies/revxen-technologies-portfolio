// ==============================
// AI SYMPTOM CHECKER (DEMO)
// ==============================

const checkBtn=document.getElementById("checkBtn");

if(checkBtn){

checkBtn.addEventListener("click",()=>{

const symptom=document.getElementById("symptom").value.toLowerCase();

const result=document.getElementById("result");

if(symptom.includes("fever")){

result.innerHTML="Possible causes may include viral infections or flu. Please consult a qualified healthcare professional for an accurate diagnosis.";

}

else if(symptom.includes("headache")){

result.innerHTML="Headaches can have many causes, including stress, dehydration, or illness. If symptoms are severe or persistent, seek medical advice.";

}

else if(symptom.includes("cough")){

result.innerHTML="A cough can be caused by allergies, a cold, or other conditions. If it lasts more than a few weeks or is severe, contact a healthcare provider.";

}

else if(symptom===""){

result.innerHTML="Please enter a symptom.";

}

else{

result.innerHTML="This demo cannot provide a medical diagnosis. Please consult a qualified healthcare professional.";

}

});

}