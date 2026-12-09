// ===== ROAMLY SHARED JAVASCRIPT (leader) =====
// Loaded on every page that needs saved trips or destination data,
// BEFORE the page's own script:
//   <script src="js/shared.js"></script>
//   <script src="js/my-page.js"></script>


// ---------- 1. Our destinations ----------
// lat / lon = the city centre, used by the maps
const destinations = [
  { name: "Paris",    emoji: "🗼", subtitle: "France", lat: 48.8566, lon: 2.3522 },
  { name: "Greece",   emoji: "🏛️", subtitle: "Athens", lat: 37.9838, lon: 23.7275 },
  { name: "Cairo",    emoji: "🐪", subtitle: "Egypt",  lat: 30.0444, lon: 31.2357 },
  { name: "Tokyo",    emoji: "🗾", subtitle: "Japan",  lat: 35.6812, lon: 139.7671 },
  { name: "Istanbul", emoji: "🕌", subtitle: "Turkey", lat: 41.0082, lon: 28.9784 },
  { name: "Oslo",     emoji: "🏔️", subtitle: "Norway", lat: 59.9139, lon: 10.7522 }
];

// Find a destination by its name, e.g. findDestination("Paris")
function findDestination(name) {
  let found = null;
  destinations.forEach(function (destination) {
    if (destination.name.toLowerCase() === String(name).toLowerCase()) {
      found = destination;
    }
  });
  return found;
}

// The emoji "photo" for a city (a pin if we don't know the city)
function destinationEmoji(name) {
  const destination = findDestination(name);
  if (destination === null) {
    return "📍";
  }
  return destination.emoji;
}


// ---------- 2. Saved trips ----------
// Trips are kept in the browser's localStorage, so every page can read them
// and they are still there after a reload. (Not in our lectures.)
// localStorage can only keep text, so JSON.stringify turns the array into text
// and JSON.parse turns it back into an array.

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

// Find one trip by its id (the id is a number)
function getTripById(id) {
  let found = null;
  getTrips().forEach(function (trip) {
    if (trip.id === Number(id)) {
      found = trip;
    }
  });
  return found;
}

// Replace a trip that changed (same id) and save
function updateTrip(changedTrip) {
  const trips = getTrips().map(function (trip) {
    if (trip.id === changedTrip.id) {
      return changedTrip;
    }
    return trip;
  });
  saveTrips(trips);
}

// The trip saved most recently (or null if there are none)
function getLatestTrip() {
  const trips = getTrips();
  if (trips.length === 0) {
    return null;
  }
  return trips[trips.length - 1];
}


// ---------- 3. Maps (OpenStreetMap) ----------
// Builds the address of an OpenStreetMap map centred on lat / lon,
// with a marker there. Put it in an <iframe>'s src.
// zoom: how far around the point the map shows (bigger = wider)
function mapAddress(lat, lon, zoom) {
  const left = lon - zoom;
  const right = lon + zoom;
  const bottom = lat - zoom / 2;
  const top = lat + zoom / 2;
  return "https://www.openstreetmap.org/export/embed.html?bbox=" +
    left + "," + bottom + "," + right + "," + top +
    "&layer=mapnik&marker=" + lat + "," + lon;
}

// Distance in km between two points on Earth (the "haversine" formula)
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


// ---------- 4. Find any place's position (the map API) ----------
// Our six destinations are answered from the list above.
// Any other place (e.g. "Lyon") is looked up with fetch on OpenStreetMap's
// free search service (Nominatim), the same way Lab 10 fetched meals.
// Gives back { name, lat, lon }, or null if the place can't be found.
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
    // No internet, or the service didn't answer
    console.log("Map search failed:", error);
  }
  return null;
}