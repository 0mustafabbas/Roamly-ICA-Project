const cityText = document.querySelector("#foodmap-city");
const map = document.querySelector("#foodmap-map");
const list = document.querySelector("#foodmap-list");
const backLink = document.querySelector("#foodmap-back");

const address = new URLSearchParams(window.location.search);
let centre = findDestination(address.get("city"));
if (centre === null) {
  centre = findDestination("Paris");
}

cityText.textContent = `Restaurants near the centre of ${centre.name}`;
backLink.href = "food.html?city=" + centre.name;

map.src = mapAddress(centre.lat, centre.lon, 0.04);

let places = restaurants.filter(function (place) {
  return place.city === centre.name;
});
places.forEach(function (place) {
  place.km = distanceKm(centre.lat, centre.lon, place.lat, place.lon);
});
places.sort(function (a, b) {
  return a.km - b.km;
});
places = places.slice(0, 3);

places.forEach(function (place, index) {
  const row = document.createElement("div");
  row.classList.add("list-row");
  if (index === places.length - 1) {
    row.classList.add("list-row-last");
  }

  const info = document.createElement("div");
  info.classList.add("grow");

  const name = document.createElement("p");
  name.classList.add("foodmap-name");
  name.textContent = `${index + 1}. ${place.name}`;

  const type = document.createElement("p");
  type.classList.add("muted");
  type.textContent = `${place.cuisine} · ${place.type}`;

  const km = document.createElement("p");
  km.classList.add("foodmap-km");
  km.textContent = place.km + " km";

  info.appendChild(name);
  info.appendChild(type);
  row.appendChild(info);
  row.appendChild(km);

  row.addEventListener("click", function () {
    document.querySelectorAll(".list-row").forEach(function (other) {
      other.classList.remove("foodmap-chosen");
    });
    row.classList.add("foodmap-chosen");
    map.src = mapAddress(place.lat, place.lon, 0.01);
  });

  list.appendChild(row);
});
