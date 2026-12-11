const destinations = [
  { name: "Paris",    emoji: "🗼", subtitle: "France", lat: 48.8566, lon: 2.3522 },
  { name: "Greece",   emoji: "🏛️", subtitle: "Athens", lat: 37.9838, lon: 23.7275 },
  { name: "Cairo",    emoji: "🐪", subtitle: "Egypt",  lat: 30.0444, lon: 31.2357 },
  { name: "Tokyo",    emoji: "🗾", subtitle: "Japan",  lat: 35.6812, lon: 139.7671 },
  { name: "Istanbul", emoji: "🕌", subtitle: "Turkey", lat: 41.0082, lon: 28.9784 },
  { name: "Oslo",     emoji: "🏔️", subtitle: "Norway", lat: 59.9139, lon: 10.7522 }
];

function findDestination(name) {
  let found = null;
  destinations.forEach(function (destination) {
    if (destination.name.toLowerCase() === String(name).toLowerCase()) {
      found = destination;
    }
  });
  return found;
}

function destinationEmoji(name) {
  const destination = findDestination(name);
  if (destination === null) {
    return "📍";
  }
  return destination.emoji;
}




function getTrips() {
  const text = localStorage.getItem("roamlyTrips");
  if (text === null) {
    return [];
  }
  return JSON.parse(text);
}

function saveTrips(trips) {
  localStorage.setItem("roamlyTrips", JSON.stringify(trips));
}

function getTripById(id) {
  let found = null;
  getTrips().forEach(function (trip) {
    if (trip.id === Number(id)) {
      found = trip;
    }
  });
  return found;
}

function updateTrip(changedTrip) {
  const trips = getTrips().map(function (trip) {
    if (trip.id === changedTrip.id) {
      return changedTrip;
    }
    return trip;
  });
  saveTrips(trips);
}

function getLatestTrip() {
  const trips = getTrips();
  if (trips.length === 0) {
    return null;
  }
  return trips[trips.length - 1];
}



function mapAddress(lat, lon, zoom) {
  const left = lon - zoom;
  const right = lon + zoom;
  const bottom = lat - zoom / 2;
  const top = lat + zoom / 2;
  return "https://www.openstreetmap.org/export/embed.html?bbox=" +
    left + "," + bottom + "," + right + "," + top +
    "&layer=mapnik&marker=" + lat + "," + lon;
}

function distanceKm(lat1, lon1, lat2, lon2) {
  const toRadians = Math.PI / 180;
  const dLat = (lat2 - lat1) * toRadians;
  const dLon = (lon2 - lon1) * toRadians;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * toRadians) * Math.cos(lat2 * toRadians) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const km = 6371 * 2 * Math.asin(Math.sqrt(a));
  return Math.round(km * 10) / 10;   // one decimal, e.g. 2.7
}



async function findPlace(name) {
  const destination = findDestination(name);
  if (destination !== null) {
    return { name: destination.name, lat: destination.lat, lon: destination.lon };
  }

  try {
    const response = await fetch(
      "https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(name)
    );
    const data = await response.json();

    if (data.length > 0) {
      return { name: name, lat: Number(data[0].lat), lon: Number(data[0].lon) };
    }
  } catch (error) {
    console.log("Map search failed:", error);
  }
  return null;
}