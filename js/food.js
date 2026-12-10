const mainSection = document.querySelector("#food-main");
const filtersSection = document.querySelector("#food-filters");
const citySelect = document.querySelector("#food-city");
const searchInput = document.querySelector("#food-search");
const categoryButtons = document.querySelectorAll(".food-category");
const activeBox = document.querySelector("#food-active");
const countText = document.querySelector("#food-count");
const list = document.querySelector("#food-list");
const noneText = document.querySelector("#food-none");
const mapLink = document.querySelector("#food-map-link");

const openFiltersBtn = document.querySelector("#food-open-filters");
const cuisineBoxes = document.querySelectorAll(".food-cuisine");
const priceButtons = document.querySelectorAll(".food-price");
const distanceRadios = document.querySelectorAll(".food-distance");
const applyBtn = document.querySelector("#food-apply");
const clearBtn = document.querySelector("#food-clear");

let category = "All";
let price = 0;

const address = new URLSearchParams(window.location.search);
if (findDestination(address.get("city")) !== null) {
  citySelect.value = findDestination(address.get("city")).name;
}

function chosenCuisines() {
  const cuisines = [];
  cuisineBoxes.forEach(function (box) {
    if (box.checked) {
      cuisines.push(box.value);
    }
  });
  return cuisines;
}

function chosenDistance() {
  let km = 0;
  distanceRadios.forEach(function (radio) {
    if (radio.checked) {
      km = Number(radio.value);
    }
  });
  return km;
}

function matchingPlaces() {
  const centre = findDestination(citySelect.value);
  const search = searchInput.value.toLowerCase();
  const cuisines = chosenCuisines();
  const maxKm = chosenDistance();

  const places = restaurants.filter(function (place) {
    return place.city === citySelect.value;
  });
  places.forEach(function (place) {
    place.km = distanceKm(centre.lat, centre.lon, place.lat, place.lon);
  });

  return places.filter(function (place) {
    const text = (place.name + " " + place.cuisine).toLowerCase();
    if (text.includes(search) === false) {
      return false;
    }

    if (category === "Local" && place.cuisine !== "Local") {
      return false;
    }
    if ((category === "Cafe" || category === "Restaurant") && place.type !== category) {
      return false;
    }

    if (cuisines.length > 0 && cuisines.includes(place.cuisine) === false) {
      return false;
    }

    if (price !== 0 && place.price !== price) {
      return false;
    }

    if (maxKm !== 0 && place.km > maxKm) {
      return false;
    }
    return true;
  });
}

function showPlaces() {
  const places = matchingPlaces();

  places.sort(function (a, b) {
    return a.km - b.km;
  });

  let word = "results";
  if (places.length === 1) {
    word = "result";
  }

  list.textContent = "";
  countText.textContent = `${places.length} ${word}`;
  applyBtn.textContent = `Apply Filters (${places.length} ${word})`;

  if (places.length === 0) {
    noneText.classList.remove("hidden");
  } else {
    noneText.classList.add("hidden");
  }

  places.forEach(function (place) {
    list.appendChild(makeCard(place));
  });

  showActiveFilters();
  mapLink.href = "food-map.html?city=" + citySelect.value;
}

function makeCard(place) {
  const card = document.createElement("div");
  card.classList.add("food-card");

  const photo = document.createElement("div");
  photo.classList.add("food-photo");
  photo.textContent = foodEmoji(place);

  const info = document.createElement("div");
  info.classList.add("food-info");

  const name = document.createElement("p");
  name.classList.add("card-title");
  name.textContent = place.name;

  const details = document.createElement("p");
  details.classList.add("muted");
  details.textContent = `${place.cuisine} · ${place.type} · ${place.km} km`;

  const priceText = document.createElement("p");
  priceText.classList.add("food-price-text");
  priceText.textContent = `${priceSigns(place.price)}   ★ ${place.rating}`;

  info.appendChild(name);
  info.appendChild(details);
  info.appendChild(priceText);

  const heart = document.createElement("button");
  heart.classList.add("food-heart");
  heart.textContent = "♡";
  heart.addEventListener("click", function () {
    if (heart.textContent === "♡") {
      heart.textContent = "♥";
    } else {
      heart.textContent = "♡";
    }
  });

  card.appendChild(photo);
  card.appendChild(info);
  card.appendChild(heart);
  return card;
}

function showActiveFilters() {
  activeBox.textContent = "";
  const labels = chosenCuisines();
  if (price !== 0) {
    labels.push(priceSigns(price));
  }
  if (chosenDistance() !== 0) {
    labels.push("Within " + chosenDistance() + " km");
  }
  labels.forEach(function (label) {
    const chip = document.createElement("span");
    chip.classList.add("chip", "chip-selected");
    chip.textContent = label;
    activeBox.appendChild(chip);
  });
}

citySelect.addEventListener("change", showPlaces);
searchInput.addEventListener("input", showPlaces);

categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    categoryButtons.forEach(function (other) {
      other.classList.remove("chip-selected");
    });
    button.classList.add("chip-selected");
    category = button.value;
    showPlaces();
  });
});

openFiltersBtn.addEventListener("click", function () {
  mainSection.classList.add("hidden");
  filtersSection.classList.remove("hidden");
});

applyBtn.addEventListener("click", function () {
  filtersSection.classList.add("hidden");
  mainSection.classList.remove("hidden");
});

cuisineBoxes.forEach(function (box) {
  box.addEventListener("change", showPlaces);
});
distanceRadios.forEach(function (radio) {
  radio.addEventListener("change", showPlaces);
});

priceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const value = Number(button.value);
    priceButtons.forEach(function (other) {
      other.classList.remove("chip-selected");
    });
    if (price === value) {
      price = 0;
    } else {
      price = value;
      button.classList.add("chip-selected");
    }
    showPlaces();
  });
});

clearBtn.addEventListener("click", function () {
  cuisineBoxes.forEach(function (box) {
    box.checked = false;
  });
  priceButtons.forEach(function (button) {
    button.classList.remove("chip-selected");
  });
  price = 0;
  distanceRadios[0].checked = true;
  showPlaces();
});

showPlaces();
