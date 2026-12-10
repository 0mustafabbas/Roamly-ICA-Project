const noTripMessage = document.querySelector("#budget-no-trip");
const summaryText = document.querySelector("#budget-summary");
const totalText = document.querySelector("#budget-total");
const remainingLabel = document.querySelector("#budget-remaining-label");
const remainingText = document.querySelector("#budget-remaining");
const barFill = document.querySelector("#budget-bar-fill");
const usedText = document.querySelector("#budget-used");
const transportText = document.querySelector("#budget-transport");
const hotelText = document.querySelector("#budget-hotel");
const foodText = document.querySelector("#budget-food");
const activitiesText = document.querySelector("#budget-activities");
const budgetInput = document.querySelector("#budget-input");
const budgetError = document.querySelector("#budget-error");
const saveBtn = document.querySelector("#budget-save");
const backLink = document.querySelector("#budget-back");

const address = new URLSearchParams(window.location.search);
const destination = address.get("destination");
const month = address.get("month");
const style = address.get("style");
const travelers = Number(address.get("travelers"));
const nights = Number(address.get("nights"));
const flight = Number(address.get("flight"));
const hotel = Number(address.get("hotel"));
const transport = Number(address.get("transport"));
const food = Number(address.get("food"));
const activities = Number(address.get("activities"));
const total = Number(address.get("total"));
const startBudget = Number(address.get("budget"));

backLink.href = "calculator-step3.html" + window.location.search;

const transportation = flight + transport;

if (destination === null || total === 0) {
  noTripMessage.classList.remove("hidden");
  summaryText.classList.add("hidden");
} else {
  summaryText.textContent = `${destination} · ${month} · ${travelers} travelers · ${nights} nights`;
}

totalText.textContent = `$${total}`;
transportText.textContent = `$${transportation}`;
hotelText.textContent = `$${hotel}`;
foodText.textContent = `$${food}`;
activitiesText.textContent = `$${activities}`;

if (startBudget > 0) {
  budgetInput.value = startBudget;
}

function showBudget() {
  const budget = Number(budgetInput.value);

  if (budget <= 0) {
    remainingText.textContent = "-";
    usedText.textContent = "-";
    barFill.style.width = "0%";
    return;
  }

  const remaining = budget - total;
  const used = Math.round(total / budget * 100);

  let barWidth = used;
  if (barWidth > 100) {
    barWidth = 100;
  }
  barFill.style.width = barWidth + "%";
  usedText.textContent = used + "%";

  if (remaining >= 0) {
    remainingLabel.textContent = "Remaining Budget";
    remainingText.textContent = `$${remaining}`;
    remainingText.classList.remove("budget-over");
    usedText.classList.remove("budget-over");
    barFill.style.backgroundColor = "#0B6E6E";
  } else {
    remainingLabel.textContent = "Over Budget by";
    remainingText.textContent = `$${total - budget}`;
    remainingText.classList.add("budget-over");
    usedText.classList.add("budget-over");
    barFill.style.backgroundColor = "#C62828";
  }
}

showBudget();

budgetInput.addEventListener("input", function () {
  budgetError.classList.add("hidden");
  showBudget();
});

saveBtn.addEventListener("click", function () {
  const budget = Number(budgetInput.value);

  if (destination === null || total === 0) {
    noTripMessage.classList.remove("hidden");
    return;
  }

  if (budget <= 0) {
    budgetError.classList.remove("hidden");
    return;
  }

  let activityList = [];
  const savedActivities = localStorage.getItem("roamlyDraftActivities");
  if (savedActivities !== null) {
    activityList = JSON.parse(savedActivities);
  }

  const trip = {
    id: Date.now(),
    destination: destination,
    month: month,
    style: style,
    travelers: travelers,
    nights: nights,
    flight: flight,
    hotel: hotel,
    transport: transport,
    food: food,
    activities: activities,
    total: total,
    budget: budget,
    activityList: activityList
  };

  const trips = getTrips();
  trips.push(trip);
  saveTrips(trips);
  localStorage.removeItem("roamlyDraftActivities");

  window.location.href = "share-trip.html?id=" + trip.id + "&saved=yes";
});
