// Event proprties opdracht

let button = document.querySelector("button")

button.addEventListener("click", (event) => {
  console.log(event.type);      // "click"
  console.log(event.target);    // element clicked
  console.log(event.timeStamp); // when element was created
    console.log(event.screenX); //horizontale positie van de pointer
    console.log("hij doet het")
});

let hallo = document.querySelector(".hallo")
if (hallo) { 
  hallo.addEventListener("mouseover", (event) => {
    console.log(event.type);      // "click"
    console.log(event.target);    // element clicked
    console.log(event.timeStamp); // when element was created
      console.log(event.screenX); //horizontale positie van de pointer
      console.log("het werkt")
  });
}

let developer = document.querySelector(".developer")
if (developer) {
developer.addEventListener("keydown", (event) => {
  console.log(event.type);      // "click"
  console.log(event.target);    // element clicked
  console.log(event.timeStamp); // when element was created
    console.log(event.screenX); //horizontale positie van de pointer
    console.log("aya")
});
}

// Form states opdracht - tekst melding veranderen als je een veld niet hebt ingevuld

// Stap 1
const search = document.querySelector('input')

// Stap 2
search.addEventListener('invalid', (event) => {

  // Stap 3
  search.setCustomValidity("Sorry, maar dit veld mag niet leeg zijn..");
})



