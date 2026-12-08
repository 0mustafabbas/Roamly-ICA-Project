// ===== CALCULATOR STEP 1 (Mustafa) =====

// ---------- 1. Select the elements ----------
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

// ---------- 2. The numbers start at 0 ----------
let travelers = 0;
let nights = 0;

// ---------- 3. Destination chosen on Amira's page ----------
// Amira's "Select" links open this page with the city in the address,
// for example: calculator-step1.html?destination=Paris
// These two lines read "Paris" from the address (not in our lectures).
const address = new URLSearchParams(window.location.search);
const chosenCity = address.get("destination");

// If a city came with the address, pick it in the dropdown
if (chosenCity !== null) {
  destinationSelect.value = chosenCity;
}

// ---------- 4. Show a number, and its error if it is 0 ----------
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

// ---------- 5. The + and − buttons ----------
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

// ---------- 6. Continue: check, then go to step 2 ----------
const monthSelect = document.querySelector("#calc-month");
const styleRadios = document.querySelectorAll(".calc-style-radio");

continueBtn.addEventListener("click", function () {
  // Show the errors if a number is still 0
  showTravelers();
  showNights();

  // Stop here if a number is still 0
  if (travelers === 0 || nights === 0) {
    return;
  }

  // Find the accommodation style that is ticked
  let style = "";
  styleRadios.forEach(function (radio) {
    if (radio.checked) {
      style = radio.value;
    }
  });

  // Open step 2, carrying this step's answers in the address
  // (window.location.href opens another page: not in our lectures)
  window.location.href = "calculator-step2.html" +
    "?destination=" + destinationSelect.value +
    "&month=" + monthSelect.value +
    "&travelers=" + travelers +
    "&nights=" + nights +
    "&style=" + style;
});