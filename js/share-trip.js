const address = new URLSearchParams(window.location.search);
const trip = getTripById(address.get("id"));

const missingMessage = document.querySelector("#share-missing");
const content = document.querySelector("#share-content");
const savedMessage = document.querySelector("#share-saved");
const backLink = document.querySelector("#share-back");

const emailInput = document.querySelector("#share-email");
const sendBtn = document.querySelector("#share-send");
const emailError = document.querySelector("#share-email-error");
const emailSuccess = document.querySelector("#share-email-success");

const includeBudget = document.querySelector("#share-include-budget");
const budgetBox = document.querySelector("#share-budget");

const linkInput = document.querySelector("#share-link");
const copyBtn = document.querySelector("#share-copy");
const copiedMessage = document.querySelector("#share-copied");

if (trip === null) {
  missingMessage.classList.remove("hidden");
  content.classList.add("hidden");
} else {
  document.querySelector("#share-title").textContent = `${trip.destination} trip`;
  document.querySelector("#share-details").textContent = `${trip.month} · ${trip.nights} nights`;
  document.querySelector("#share-travelers").textContent = `${trip.travelers} travelers`;
  document.querySelector("#share-total").textContent = `$${trip.total}`;
  document.querySelector("#share-per-person").textContent = `$${Math.round(trip.total / trip.travelers)}`;

  linkInput.value = "https://roamly.app/trip/" + trip.id;

  backLink.href = "trip-summary.html?id=" + trip.id;

  if (address.get("saved") === "yes") {
    savedMessage.classList.remove("hidden");
  }
}

sendBtn.addEventListener("click", function () {
  const email = emailInput.value;

  if (email.includes("@") && email.includes(".")) {
    emailError.classList.add("hidden");
    emailSuccess.textContent = `Invite sent to ${email}`;
    emailSuccess.classList.remove("hidden");
    emailInput.value = "";
  } else {
    emailSuccess.classList.add("hidden");
    emailError.classList.remove("hidden");
  }
});

includeBudget.addEventListener("change", function () {
  budgetBox.classList.toggle("hidden");
});

copyBtn.addEventListener("click", function () {
  linkInput.select();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(linkInput.value).catch(function () {
    });
  }
  copiedMessage.classList.remove("hidden");
});
