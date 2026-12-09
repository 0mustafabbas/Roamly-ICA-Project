// ===== CALCULATOR STEP 3 (Mustafa) =====

// ---------- 1. Select the elements ----------
const summaryText = document.querySelector("#calc-summary");
const flightText = document.querySelector("#calc-flight");
const hotelText = document.querySelector("#calc-hotel");
const transportText = document.querySelector("#calc-transport");
const foodText = document.querySelector("#calc-food");
const activitiesText = document.querySelector("#calc-activities");
const totalText = document.querySelector("#calc-total");
const destinationError = document.querySelector("#calc-destination-error");

const budgetInput = document.querySelector("#calc-budget");
const confirmBtn = document.querySelector("#calc-budget-confirm");
const budgetMessage = document.querySelector("#calc-budget-message");
const continueBtn = document.querySelector("#calc-to-budget");

// ---------- 2. Read the answers from steps 1 and 2 (in the address) ----------
const address = new URLSearchParams(window.location.search);
const destination = address.get("destination");
const month = address.get("month");
const style = address.get("style");
const travelers = Number(address.get("travelers"));
const nights = Number(address.get("nights"));
const activities = Number(address.get("activities"));

// ---------- 3. Our price data for each destination (in $) ----------
// flight:    one return flight, per person
// hotel:     one night, per person, Budget style
// transport: getting around for the whole trip, per person
// food:      food for the whole trip, per person
let flight = 0;
let hotel = 0;
let transport = 0;
let food = 0;
let validDestination = true;

switch (destination) {
  case "Paris":
    flight = 1150;
    hotel = 90;
    transport = 200;
    food = 175;
    break;
  case "Greece":
    flight = 450;
    hotel = 70;
    transport = 120;
    food = 150;
    break;
  case "Cairo":
    flight = 80;
    hotel = 40;
    transport = 60;
    food = 80;
    break;
  case "Tokyo":
    flight = 1300;
    hotel = 100;
    transport = 220;
    food = 200;
    break;
  case "Istanbul":
    flight = 350;
    hotel = 55;
    transport = 100;
    food = 120;
    break;
  case "Oslo":
    flight = 700;
    hotel = 130;
    transport = 250;
    food = 260;
    break;
  default:
    // Empty or unknown destination
    validDestination = false;
}

// ---------- 4. Nicer hotels cost more ----------
switch (style) {
  case "Mid-range":
    hotel = hotel * 2;
    break;
  case "Luxury":
    hotel = hotel * 4;
    break;
  default:
    // Budget: keep the price as it is
}

// ---------- 5. Calculate each cost and the total ----------
const flightTotal = flight * travelers;
const hotelTotal = hotel * nights * travelers;
const transportTotal = transport * travelers;
const foodTotal = food * travelers;
const total = flightTotal + hotelTotal + transportTotal + foodTotal + activities;

// ---------- 6. Show them on the page ----------
if (validDestination) {
  destinationError.classList.add("hidden");

  summaryText.textContent = `${destination} · ${month} · ${travelers} travelers · ${nights} nights · ${style}`;
  flightText.textContent = `$${flightTotal}`;
  hotelText.textContent = `$${hotelTotal}`;
  transportText.textContent = `$${transportTotal}`;
  foodText.textContent = `$${foodTotal}`;
  activitiesText.textContent = `$${activities}`;
  totalText.textContent = `$${total}`;
} else {
  // No valid destination: show the error and no prices
  destinationError.classList.remove("hidden");

  summaryText.textContent = "No destination chosen";
  flightText.textContent = "-";
  hotelText.textContent = "-";
  transportText.textContent = "-";
  foodText.textContent = "-";
  activitiesText.textContent = "-";
  totalText.textContent = "-";
}

// ---------- 7. Set budget + Confirm ----------
let budget = 0;

confirmBtn.addEventListener("click", function () {
  budget = Number(budgetInput.value);
  budgetMessage.classList.remove("hidden");

  if (budget >= total) {
    budgetMessage.textContent = `Within budget: $${budget - total} to spare`;
  } else if (budget > 0) {
    budgetMessage.textContent = `Over budget by $${total - budget}`;
  } else {
    budgetMessage.textContent = "Please enter a budget above 0";
  }
});

// ---------- 8. Continue to budget ----------
continueBtn.addEventListener("click", function () {
  // No valid destination: stay here and show the error
  if (validDestination === false) {
    destinationError.classList.remove("hidden");
    return;
  }

  // A budget typed but not confirmed still counts
  if (Number(budgetInput.value) > 0) {
    budget = Number(budgetInput.value);
  }

  // Open Track Budget, carrying steps 1-2 (already in this page's address)
  // plus every cost, the total and the budget
  window.location.href = "track-budget.html" + window.location.search +
    "&flight=" + flightTotal +
    "&hotel=" + hotelTotal +
    "&transport=" + transportTotal +
    "&food=" + foodTotal +
    "&total=" + total +
    "&budget=" + budget;
});