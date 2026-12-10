const destinationSelect = document.querySelector("#calc-destination");

const travelersCount = document.querySelector("#calc-travelers");
const travelersMinus = document.querySelector("#calc-travelers-minus");
const travelersPlus = document.querySelector("#calc-travelers-plus");
const travelersError = document.querySelector("#calc-travelers-error");

const nightsCount = document.querySelector("#calc-nights");
const nightsMinus = document.querySelector("#calc-nights-minus");
const nightsPlus = document.querySelector("#calc-nights-plus");
const nightsError = document.querySelector("#calc-nights-error");

const continueBtn = document.querySelector("#calc-to-step2");

let travelers = 0;
let nights = 0;


const address = new URLSearchParams(window.location.search);
const chosenCity = address.get("destination");

if (chosenCity !== null) {
  destinationSelect.value = chosenCity;
}

function showTravelers() {
  travelersCount.textContent = travelers;
  if (travelers === 0) {
    travelersError.classList.remove("hidden");
  } else {
    travelersError.classList.add("hidden");
  }
}

function showNights() {
  nightsCount.textContent = nights;
  if (nights === 0) {
    nightsError.classList.remove("hidden");
  } else {
    nightsError.classList.add("hidden");
  }
}

travelersPlus.addEventListener("click", function () {
  travelers = travelers + 1;
  showTravelers();
});

travelersMinus.addEventListener("click", function () {
  // Never go below 0
  if (travelers > 0) {
    travelers = travelers - 1;
  }
  showTravelers();
});

nightsPlus.addEventListener("click", function () {
  nights = nights + 1;
  showNights();
});

nightsMinus.addEventListener("click", function () {
  if (nights > 0) {
    nights = nights - 1;
  }
  showNights();
});

const monthSelect = document.querySelector("#calc-month");
const styleRadios = document.querySelectorAll(".calc-style-radio");

continueBtn.addEventListener("click", function () {
  showTravelers();
  showNights();

  if (travelers === 0 || nights === 0) {
    return;
  }

  let style = "";
  styleRadios.forEach(function (radio) {
    if (radio.checked) {
      style = radio.value;
    }
  });


  window.location.href = "calculator-step2.html" +
    "?destination=" + destinationSelect.value +
    "&month=" + monthSelect.value +
    "&travelers=" + travelers +
    "&nights=" + nights +
    "&style=" + style;
});