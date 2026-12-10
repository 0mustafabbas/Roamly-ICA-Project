const routeText = document.querySelector("#options-route");
const distanceText = document.querySelector("#options-distance");
const errorText = document.querySelector("#options-error");
const list = document.querySelector("#options-list");
const stationsBtn = document.querySelector("#options-stations");

const address = new URLSearchParams(window.location.search);
const from = address.get("from");
const to = address.get("to");

routeText.textContent = `${from} → ${to}`;

const ways = [
  { name: "✈️ Flight", speed: 750, perKm: 0.08, start: 60, minKm: 300, maxKm: 20000 },
  { name: "🚆 Train",  speed: 160, perKm: 0.12, start: 8,  minKm: 0,   maxKm: 2000 },
  { name: "🚌 Bus",    speed: 70,  perKm: 0.06, start: 3,  minKm: 0,   maxKm: 1500 },
  { name: "🚕 Taxi",   speed: 60,  perKm: 1.5,  start: 5,  minKm: 0,   maxKm: 300 },
  { name: "🚇 Metro",  speed: 30,  perKm: 0,    start: 2,  minKm: 0,   maxKm: 40 }
];

function formatTime(hours) {
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const min = totalMinutes % 60;
  if (h === 0) {
    return min + "min";
  }
  return h + "h " + min + "min";
}

function makeCard(way, km) {
  const card = document.createElement("div");
  card.classList.add("options-card");

  const info = document.createElement("div");
  info.classList.add("grow");

  const name = document.createElement("p");
  name.classList.add("card-title");
  name.textContent = way.name;

  const time = document.createElement("p");
  time.classList.add("muted");

  const price = document.createElement("p");
  price.classList.add("options-price");

  if (km >= way.minKm && km <= way.maxKm) {
    time.textContent = formatTime(km / way.speed);
    price.textContent = "$" + Math.round(way.start + km * way.perKm);
  } else {
    time.textContent = "Not available for this distance";
    price.textContent = "-";
  }

  info.appendChild(name);
  info.appendChild(time);
  card.appendChild(info);
  card.appendChild(price);

  card.addEventListener("click", function () {
    document.querySelectorAll(".options-card").forEach(function (other) {
      other.classList.remove("options-chosen");
    });
    card.classList.add("options-chosen");
  });

  return card;
}

async function showOptions() {
  const start = await findPlace(from);
  const end = await findPlace(to);

  if (start === null || end === null) {
    distanceText.textContent = "";
    errorText.classList.remove("hidden");
    return;
  }

  let km = Math.round(distanceKm(start.lat, start.lon, end.lat, end.lon) * 1.2);

  if (km < 3) {
    km = 3;
  }
  distanceText.textContent = `About ${km} km`;

  ways.forEach(function (way) {
    list.appendChild(makeCard(way, km));
  });
}

showOptions();

stationsBtn.addEventListener("click", function () {
  window.location.href = "nearby-stations.html?city=" + encodeURIComponent(to);
});
