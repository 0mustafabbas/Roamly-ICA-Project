const restaurants = [
  { city: "Paris", name: "Bistro Central", cuisine: "Local", type: "Restaurant", price: 2, rating: 4.6, lat: 48.8628, lon: 2.3577 },
  { city: "Paris", name: "Maison Paris", cuisine: "Local", type: "Restaurant", price: 3, rating: 4.7, lat: 48.8458, lon: 2.3807 },
  { city: "Paris", name: "Café de la Seine", cuisine: "Local", type: "Cafe", price: 1, rating: 4.4, lat: 48.8524, lon: 2.3499 },
  { city: "Paris", name: "Trattoria Roma", cuisine: "Italian", type: "Restaurant", price: 2, rating: 4.3, lat: 48.8710, lon: 2.3143 },
  { city: "Paris", name: "Le Petit Sushi", cuisine: "Asian", type: "Restaurant", price: 2, rating: 4.5, lat: 48.8430, lon: 2.2956 },
  { city: "Greece", name: "Taverna Plaka", cuisine: "Local", type: "Restaurant", price: 2, rating: 4.7, lat: 37.9785, lon: 23.7263 },
  { city: "Greece", name: "Souvlaki Corner", cuisine: "Local", type: "Restaurant", price: 1, rating: 4.5, lat: 37.9897, lon: 23.7404 },
  { city: "Greece", name: "Acropolis Café", cuisine: "Local", type: "Cafe", price: 1, rating: 4.3, lat: 37.9776, lon: 23.7209 },
  { city: "Greece", name: "Mare Mediterranean", cuisine: "Mediterranean", type: "Restaurant", price: 3, rating: 4.6, lat: 37.9576, lon: 23.7554 },
  { city: "Greece", name: "Pasta Bella", cuisine: "Italian", type: "Restaurant", price: 2, rating: 4.2, lat: 38.0024, lon: 23.7077 },
  { city: "Cairo", name: "Koshary Corner", cuisine: "Local", type: "Restaurant", price: 1, rating: 4.6, lat: 30.0506, lon: 31.2370 },
  { city: "Cairo", name: "Nile View Grill", cuisine: "Mediterranean", type: "Restaurant", price: 3, rating: 4.5, lat: 30.0414, lon: 31.2162 },
  { city: "Cairo", name: "Downtown Café", cuisine: "Local", type: "Cafe", price: 1, rating: 4.3, lat: 30.0438, lon: 31.2398 },
  { city: "Cairo", name: "Fatayer House", cuisine: "Local", type: "Restaurant", price: 1, rating: 4.4, lat: 30.0637, lon: 31.2544 },
  { city: "Cairo", name: "Noodle Bar Cairo", cuisine: "Asian", type: "Restaurant", price: 2, rating: 4.1, lat: 30.0085, lon: 31.2596 },
  { city: "Tokyo", name: "Ramen Ichiban", cuisine: "Local", type: "Restaurant", price: 1, rating: 4.7, lat: 35.6826, lon: 139.7573 },
  { city: "Tokyo", name: "Sushi Ginza", cuisine: "Local", type: "Restaurant", price: 3, rating: 4.8, lat: 35.6704, lon: 139.7671 },
  { city: "Tokyo", name: "Matcha Café", cuisine: "Local", type: "Cafe", price: 1, rating: 4.5, lat: 35.6863, lon: 139.7694 },
  { city: "Tokyo", name: "Pizzeria Tokyo", cuisine: "Italian", type: "Restaurant", price: 2, rating: 4.2, lat: 35.6654, lon: 139.7335 },
  { city: "Tokyo", name: "Burger Lab", cuisine: "Other", type: "Restaurant", price: 2, rating: 4.0, lat: 35.7102, lon: 139.7372 },
  { city: "Istanbul", name: "Kebab Sultan", cuisine: "Local", type: "Restaurant", price: 1, rating: 4.6, lat: 41.0014, lon: 28.9751 },
  { city: "Istanbul", name: "Bosphorus Fish House", cuisine: "Mediterranean", type: "Restaurant", price: 3, rating: 4.7, lat: 41.0261, lon: 28.9984 },
  { city: "Istanbul", name: "Galata Coffee", cuisine: "Local", type: "Cafe", price: 1, rating: 4.4, lat: 41.0175, lon: 28.9739 },
  { city: "Istanbul", name: "Meze Garden", cuisine: "Mediterranean", type: "Restaurant", price: 2, rating: 4.5, lat: 41.0005, lon: 28.9960 },
  { city: "Istanbul", name: "Dragon Wok", cuisine: "Asian", type: "Restaurant", price: 2, rating: 4.0, lat: 41.0082, lon: 28.9318 },
  { city: "Oslo", name: "Fjord Kitchen", cuisine: "Local", type: "Restaurant", price: 3, rating: 4.6, lat: 59.9050, lon: 10.7491 },
  { city: "Oslo", name: "Nordic Café", cuisine: "Local", type: "Cafe", price: 2, rating: 4.4, lat: 59.9178, lon: 10.7567 },
  { city: "Oslo", name: "Fish & Chips Oslo", cuisine: "Other", type: "Restaurant", price: 2, rating: 4.2, lat: 59.9012, lon: 10.7219 },
  { city: "Oslo", name: "Bella Napoli", cuisine: "Italian", type: "Restaurant", price: 2, rating: 4.3, lat: 59.9139, lon: 10.7810 },
  { city: "Oslo", name: "Tokyo Bowl", cuisine: "Asian", type: "Restaurant", price: 2, rating: 4.1, lat: 59.9292, lon: 10.6993 }

];

function priceSigns(price) {
  let signs = "";
  for (let i = 0; i < price; i++) {
    signs = signs + "$";
  }
  return signs;
}

function foodEmoji(restaurant) {
  if (restaurant.type === "Cafe") {
    return "☕";
  }
  switch (restaurant.cuisine) {
    case "Italian":
      return "🍝";
    case "Asian":
      return "🍜";
    case "Mediterranean":
      return "🥗";
    case "Other":
      return "🍔";
    default:
      return "🍽️";
  }
}
