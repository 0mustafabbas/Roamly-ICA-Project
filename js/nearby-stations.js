const cityText = document.querySelector("#stations-city");
const map = document.querySelector("#stations-map");
const loadingText = document.querySelector("#stations-loading");
const errorText = document.querySelector("#stations-error");
const list = document.querySelector("#stations-list");

const address = new URLSearchParams(window.location.search);
const city = address.get("city");

const knownStations = [
  { city: "Paris", name: "Gare du Nord", type: "Train station", lat: 48.8809, lon: 2.3553 },
  { city: "Paris", name: "Châtelet-Les Halles", type: "Metro station", lat: 48.8620, lon: 2.3470 },
  { city: "Paris", name: "Gare de Lyon", type: "Train station", lat: 48.8443, lon: 2.3743 },
  { city: "Greece", name: "Syntagma", type: "Metro station", lat: 37.9755, lon: 23.7355 },
  { city: "Greece", name: "Monastiraki", type: "Metro station", lat: 37.9761, lon: 23.7255 },
  { city: "Greece", name: "Athens Central Station", type: "Train station", lat: 37.9922, lon: 23.7207 },
  { city: "Cairo", name: "Sadat", type: "Metro station", lat: 30.0444, lon: 31.2357 },
  { city: "Cairo", name: "Attaba", type: "Metro station", lat: 30.0526, lon: 31.2470 },
  { city: "Cairo", name: "Ramses Station", type: "Train station", lat: 30.0626, lon: 31.2467 },
  { city: "Tokyo", name: "Tokyo Station", type: "Train station", lat: 35.6812, lon: 139.7671 },
  { city: "Tokyo", name: "Ginza", type: "Metro station", lat: 35.6717, lon: 139.7650 },
  { city: "Tokyo", name: "Shinjuku Station", type: "Train station", lat: 35.6896, lon: 139.7006 },
  { city: "Istanbul", name: "Sirkeci", type: "Train station", lat: 41.0150, lon: 28.9770 },
  { city: "Istanbul", name: "Yenikapı", type: "Metro station", lat: 41.0050, lon: 28.9510 },
  { city: "Istanbul", name: "Taksim", type: "Metro station", lat: 41.0369, lon: 28.9850 },
  { city: "Oslo", name: "Oslo Central Station", type: "Train station", lat: 59.9111, lon: 10.7528 },
  { city: "Oslo", name: "Jernbanetorget", type: "Metro station", lat: 59.9119, lon: 10.7500 },
  { city: "Oslo", name: "Nationaltheatret", type: "Train station", lat: 59.9146, lon: 10.7310 }
];

async function fetchStations(place) {
  try {
    const response = await fetch(
      "https://nominatim.openstreetmap.org/search?format=json&limit=5&q=" +
      encodeURIComponent("train station " + place)
    );
    const data = await response.json();

    return data.map(function (result) {
      return {
        city: place,
        name: result.display_name.split(",")[0],
        type: "Station",
        lat: Number(result.lat),
        lon: Number(result.lon)
      };
    });
  } catch (error) {
    console.log("Station search failed:", error);
    return [];
  }
}

function showOnMap(station) {
  map.src = mapAddress(station.lat, station.lon, 0.02);
}

async function showStations() {
  if (city === null || city === "") {
    loadingText.classList.add("hidden");
    errorText.textContent = "Please select a destination first.";
    errorText.classList.remove("hidden");
    return;
  }

  cityText.textContent = `Stations near the centre of ${city}`;

  const centre = await findPlace(city);
  if (centre === null) {
    loadingText.classList.add("hidden");
    errorText.classList.remove("hidden");
    return;
  }

  map.src = mapAddress(centre.lat, centre.lon, 0.04);

  let stations = knownStations.filter(function (station) {
    return station.city.toLowerCase() === centre.name.toLowerCase();
  });
  if (stations.length === 0) {
    stations = await fetchStations(city);
  }

  loadingText.classList.add("hidden");
  if (stations.length === 0) {
    errorText.classList.remove("hidden");
    return;
  }

  stations.forEach(function (station) {
    station.km = distanceKm(centre.lat, centre.lon, station.lat, station.lon);
  });
  stations.sort(function (a, b) {
    return a.km - b.km;
  });
  stations = stations.slice(0, 3);

  stations.forEach(function (station, index) {
    const row = document.createElement("div");
    row.classList.add("list-row");
    if (index === stations.length - 1) {
      row.classList.add("list-row-last");
    }

    const info = document.createElement("div");
    info.classList.add("grow");

    const name = document.createElement("p");
    name.classList.add("stations-name");
    name.textContent = `${index + 1}. ${station.name}`;

    const type = document.createElement("p");
    type.classList.add("muted");
    type.textContent = station.type;

    const km = document.createElement("p");
    km.classList.add("stations-km");
    km.textContent = station.km + " km";

    info.appendChild(name);
    info.appendChild(type);
    row.appendChild(info);
    row.appendChild(km);

    row.addEventListener("click", function () {
      document.querySelectorAll(".list-row").forEach(function (other) {
        other.classList.remove("stations-chosen");
      });
      row.classList.add("stations-chosen");
      showOnMap(station);
    });

    list.appendChild(row);
  });

  list.classList.remove("hidden");
}

showStations();
