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

const address = new URLSearchParams(window.location.search);
const destination = address.get("destination");
const month = address.get("month");
const style = address.get("style");
const travelers = Number(address.get("travelers"));
const nights = Number(address.get("nights"));
const activities = Number(address.get("activities"));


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
    validDestination = false;
}

switch (style) {
  case "Mid-range":
    hotel = hotel * 2;
    break;
  case "Luxury":
    hotel = hotel * 4;
    break;
  default:
}

const flightTotal = flight * travelers;
const hotelTotal = hotel * nights * travelers;
const transportTotal = transport * travelers;
const foodTotal = food * travelers;
const total = flightTotal + hotelTotal + transportTotal + foodTotal + activities;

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
  destinationError.classList.remove("hidden");

  summaryText.textContent = "No destination chosen";
  flightText.textContent = "-";
  hotelText.textContent = "-";
  transportText.textContent = "-";
  foodText.textContent = "-";
  activitiesText.textContent = "-";
  totalText.textContent = "-";
}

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

continueBtn.addEventListener("click", function () {
  // No valid destination: stay here and show the error
  if (validDestination === false) {
    destinationError.classList.remove("hidden");
    return;
  }

  if (Number(budgetInput.value) > 0) {
    budget = Number(budgetInput.value);
  }

  window.location.href = "track-budget.html" + window.location.search +
    "&flight=" + flightTotal +
    "&hotel=" + hotelTotal +
    "&transport=" + transportTotal +
    "&food=" + foodTotal +
    "&total=" + total +
    "&budget=" + budget;
});