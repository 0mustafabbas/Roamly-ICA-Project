const fromInput = document.querySelector("#transport-from");
const toInput = document.querySelector("#transport-to");
const errorText = document.querySelector("#transport-error");
const findBtn = document.querySelector("#transport-find");
const stationsBtn = document.querySelector("#transport-stations");

const address = new URLSearchParams(window.location.search);
if (address.get("to") !== null) {
  toInput.value = address.get("to");
}

findBtn.addEventListener("click", function () {
  const from = fromInput.value;
  const to = toInput.value;

  if (from === "" || to === "") {
    errorText.textContent = "Error: Please complete both fields";
    errorText.classList.remove("hidden");
    return;
  }

  window.location.href = "transport-options.html?from=" + encodeURIComponent(from) +
    "&to=" + encodeURIComponent(to);
});

stationsBtn.addEventListener("click", function () {
  const to = toInput.value;

  if (to === "") {
    errorText.textContent = "Please select a destination";
    errorText.classList.remove("hidden");
    return;
  }

  window.location.href = "nearby-stations.html?city=" + encodeURIComponent(to);
});

fromInput.addEventListener("input", function () {
  errorText.classList.add("hidden");
});
toInput.addEventListener("input", function () {
  errorText.classList.add("hidden");
});
