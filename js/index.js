// ===== HOME PAGE (leader) =====
// Shows the 2 most recent saved trips in the "My Trips" section.
// getTrips() and destinationEmoji() come from js/shared.js

const homeTrips = document.querySelector("#home-trips");
const trips = getTrips();

if (trips.length === 0) {
  // No trips yet: one card that invites the user to plan one
  const empty = document.createElement("a");
  empty.href = "choose-destination.html";
  empty.classList.add("card", "home-grow");

  const title = document.createElement("p");
  title.classList.add("card-title");
  title.textContent = "No trips yet";

  const text = document.createElement("p");
  text.classList.add("muted");
  text.textContent = "Choose a destination to plan your first trip";

  empty.appendChild(title);
  empty.appendChild(text);
  homeTrips.appendChild(empty);
} else {
  // The newest trips are at the end of the array: take the last 2, newest first
  const latest = trips.slice(-2).reverse();

  latest.forEach(function (trip) {
    // Each trip card opens My Trips
    const card = document.createElement("a");
    card.href = "my-trips.html";
    card.classList.add("home-trip");

    const photo = document.createElement("div");
    photo.classList.add("photo", "photo-emoji");
    photo.textContent = destinationEmoji(trip.destination);

    const name = document.createElement("p");
    name.classList.add("card-title");
    name.textContent = `${trip.destination} trip`;

    const details = document.createElement("p");
    details.classList.add("muted");
    details.textContent = `${trip.month} · $${trip.total}`;

    card.appendChild(photo);
    card.appendChild(name);
    card.appendChild(details);
    homeTrips.appendChild(card);
  });

  // Only one trip: an empty space keeps the card half-width
  if (latest.length === 1) {
    const spacer = document.createElement("div");
    spacer.classList.add("home-trip");
    homeTrips.appendChild(spacer);
  }
}