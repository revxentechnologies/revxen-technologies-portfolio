// ==============================
// RESERVATION FORM
// ==============================

const reservationForm = document.querySelector(".reservation-form");

if(reservationForm){

reservationForm.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your reservation request has been received. (Demo Website)");

reservationForm.reset();

});

}