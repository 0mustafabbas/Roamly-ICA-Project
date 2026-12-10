const searchInput = document.querySelector("#dest-search");
const searchBtn = document.querySelector("#dest-search-btn");
const noneMessage = document.querySelector("#dest-none");
const cards = document.querySelectorAll(".dest-card");

function filterCards() {
  const search = searchInput.value.toLowerCase();
  let shown = 0;

  cards.forEach(function (card) {
    const name = card.querySelector(".dest-name").textContent.toLowerCase();

    if (name.includes(search)) {
      card.classList.remove("hidden");
      shown = shown + 1;
    } else {
      card.classList.add("hidden");
    }
  });

  if (shown === 0) {
    noneMessage.classList.remove("hidden");
  } else {
    noneMessage.classList.add("hidden");
  }
}

searchBtn.addEventListener("click", filterCards);
searchInput.addEventListener("input", filterCards);

const address = new URLSearchParams(window.location.search);
const startSearch = address.get("search");

if (startSearch !== null) {
  searchInput.value = startSearch;
  filterCards();
}
