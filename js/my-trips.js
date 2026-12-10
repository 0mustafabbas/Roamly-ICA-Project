const emptyCard = document.querySelector("#trips-empty");
const list = document.querySelector("#trips-list");

const trips = getTrips().reverse();

if (trips.length === 0) {
  emptyCard.classList.remove("hidden");
}

trips.forEach(function (trip) {
  const card = document.createElement("a");
  card.href = "trip-summary.html?id=" + trip.id;
  card.classList.add("trips-card");

  const photo = document.createElement("div");
  photo.classList.add("trips-photo");
  photo.textContent = destinationEmoji(trip.destination);

  const info = document.createElement("div");
  info.classList.add("trips-info");

  const name = document.createElement("p");
  name.classList.add("card-title");
  name.textContent = `${trip.destination} trip`;

  const dates = document.createElement("p");
  dates.classList.add("muted");
  dates.textContent = `${trip.month} · ${trip.nights} nights · ${trip.travelers} travelers`;

  const price = document.createElement("p");
  price.classList.add("trips-price");
  price.textContent = `$${trip.total} estimated`;

  info.appendChild(name);
  info.appendChild(dates);
  info.appendChild(price);

  card.appendChild(photo);
  card.appendChild(info);
  list.appendChild(card);
});
