const address = new URLSearchParams(window.location.search);
const trip = getTripById(address.get("id"));

const missingMessage = document.querySelector("#summary-missing");
const content = document.querySelector("#summary-content");
const photo = document.querySelector("#summary-photo");
const title = document.querySelector("#summary-title");
const details = document.querySelector("#summary-details");
const plan = document.querySelector("#summary-plan");
const editPlanLink = document.querySelector("#summary-edit-plan");
const shareLink = document.querySelector("#summary-share");
const transportLink = document.querySelector("#summary-transport-btn");

if (trip === null) {
  missingMessage.classList.remove("hidden");
  content.classList.add("hidden");
} else {
  showTrip();
}

function showTrip() {
  photo.textContent = destinationEmoji(trip.destination);
  title.textContent = `${trip.destination} trip`;
  details.textContent = `${trip.month} · ${trip.nights} nights · ${trip.travelers} travelers`;

  document.querySelector("#summary-flight").textContent = `$${trip.flight}`;
  document.querySelector("#summary-hotel").textContent = `$${trip.hotel}`;
  document.querySelector("#summary-transport").textContent = `$${trip.transport}`;
  document.querySelector("#summary-food").textContent = `$${trip.food}`;
  document.querySelector("#summary-activities").textContent = `$${trip.activities}`;
  document.querySelector("#summary-total").textContent = `$${trip.total}`;

  editPlanLink.href = "itinerary.html?id=" + trip.id;
  shareLink.href = "share-trip.html?id=" + trip.id;
  transportLink.href = "transport.html?to=" + trip.destination;

  const activities = trip.activityList.slice();
  activities.sort(function (a, b) {
    return a.day - b.day;
  });

  if (activities.length === 0) {
    const row = document.createElement("div");
    row.classList.add("list-row", "list-row-last");
    const text = document.createElement("p");
    text.classList.add("muted");
    text.textContent = "No activities yet. Tap \"Edit plan\" to add some.";
    row.appendChild(text);
    plan.appendChild(row);
  }

  activities.forEach(function (activity, index) {
    const row = document.createElement("div");
    row.classList.add("list-row");
    if (index === activities.length - 1) {
      row.classList.add("list-row-last");
    }

    const name = document.createElement("p");
    name.classList.add("summary-name");
    name.textContent = activity.name;

    const day = document.createElement("p");
    day.classList.add("muted");
    day.textContent = "Day " + activity.day;

    row.appendChild(name);
    row.appendChild(day);
    plan.appendChild(row);
  });
}
