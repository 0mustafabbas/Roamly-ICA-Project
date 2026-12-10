const nameInput = document.querySelector("#calc-activity-name");
const dayInput = document.querySelector("#calc-activity-day");
const costInput = document.querySelector("#calc-activity-cost");
const notesInput = document.querySelector("#calc-activity-notes");
const activityError = document.querySelector("#calc-activity-error");
const addBtn = document.querySelector("#calc-add-activity");
const list = document.querySelector("#calc-activity-list");
const totalText = document.querySelector("#calc-activity-total");
const continueBtn = document.querySelector("#calc-to-step3");

let activities = [];

function showActivities() {
  list.textContent = "";
  let total = 0;

  activities.forEach(function (activity) {
    const item = document.createElement("div");
    item.classList.add("calc2-item");

    const info = document.createElement("div");
    info.classList.add("calc2-grow");

    const name = document.createElement("p");
    name.classList.add("card-title");
    name.textContent = activity.name;

    const day = document.createElement("p");
    day.classList.add("muted");
    day.textContent = "Day " + activity.day;

    info.appendChild(name);
    info.appendChild(day);

    const price = document.createElement("p");
    price.classList.add("calc2-price");
    price.textContent = "$" + activity.cost;

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("calc2-remove");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      activities = activities.filter(function (a) {
        return a !== activity;
      });
      showActivities();
    });

    item.appendChild(info);
    item.appendChild(price);
    item.appendChild(removeBtn);
    list.appendChild(item);

    total = total + activity.cost;
  });

  totalText.textContent = "$" + total;
}

addBtn.addEventListener("click", function () {
  const name = nameInput.value;
  const cost = Number(costInput.value);   
  let day = Number(dayInput.value);

  if (name !== "" && cost > 0) {
    activityError.classList.add("hidden");
  } else {
    activityError.classList.remove("hidden");
    return;
  }

  if (day < 1) {
    day = 1;
  }

  activities.push({ name: name, day: day, cost: cost, notes: notesInput.value });
  showActivities();

  nameInput.value = "";
  dayInput.value = "";
  costInput.value = "";
  notesInput.value = "";
});

continueBtn.addEventListener("click", function () {
  let total = 0;
  activities.forEach(function (activity) {
    total = total + activity.cost;
  });

  localStorage.setItem("roamlyDraftActivities", JSON.stringify(activities));

  let answers = window.location.search;
  if (answers === "") {
    answers = "?";
  }
  window.location.href = "calculator-step3.html" + answers + "&activities=" + total;
});