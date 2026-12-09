// ===== CALCULATOR STEP 2 (Mustafa) =====

// ---------- 1. Select the elements ----------
const nameInput = document.querySelector("#calc-activity-name");
const dayInput = document.querySelector("#calc-activity-day");
const costInput = document.querySelector("#calc-activity-cost");
const notesInput = document.querySelector("#calc-activity-notes");
const activityError = document.querySelector("#calc-activity-error");
const addBtn = document.querySelector("#calc-add-activity");
const list = document.querySelector("#calc-activity-list");
const totalText = document.querySelector("#calc-activity-total");
const continueBtn = document.querySelector("#calc-to-step3");

// ---------- 2. The activities: an array that starts empty ----------
// Each activity is an object: { name: "Eiffel Tower", day: 1, cost: 35, notes: "" }
let activities = [];

// ---------- 3. Show the list and the total ----------
function showActivities() {
  // Empty the list, then add one item per activity
  list.textContent = "";
  let total = 0;

  activities.forEach(function (activity) {
    // The item box
    const item = document.createElement("div");
    item.classList.add("calc2-item");

    // Left side: name and day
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

    // The price
    const price = document.createElement("p");
    price.classList.add("calc2-price");
    price.textContent = "$" + activity.cost;

    // The Remove button: takes this activity out of the array
    const removeBtn = document.createElement("button");
    removeBtn.classList.add("calc2-remove");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      activities = activities.filter(function (a) {
        return a !== activity;
      });
      showActivities();
    });

    // Put the parts in the item, and the item in the list
    item.appendChild(info);
    item.appendChild(price);
    item.appendChild(removeBtn);
    list.appendChild(item);

    total = total + activity.cost;
  });

  totalText.textContent = "$" + total;
}

// ---------- 4. + Add Activity ----------
addBtn.addEventListener("click", function () {
  const name = nameInput.value;
  const cost = Number(costInput.value);   // turn the typed text into a number
  let day = Number(dayInput.value);

  // Name required, cost above 0: otherwise show the error and stop
  if (name !== "" && cost > 0) {
    activityError.classList.add("hidden");
  } else {
    activityError.classList.remove("hidden");
    return;
  }

  // No day typed? Use day 1
  if (day < 1) {
    day = 1;
  }

  activities.push({ name: name, day: day, cost: cost, notes: notesInput.value });
  showActivities();

  // Empty the boxes for the next activity
  nameInput.value = "";
  dayInput.value = "";
  costInput.value = "";
  notesInput.value = "";
});

// ---------- 5. Continue: go to step 3 with everything so far ----------
continueBtn.addEventListener("click", function () {
  // Add up the activities
  let total = 0;
  activities.forEach(function (activity) {
    total = total + activity.cost;
  });

  // Remember the list of activities, so the saved trip's itinerary can show them
  // (localStorage keeps text between pages: not in our lectures)
  localStorage.setItem("roamlyDraftActivities", JSON.stringify(activities));

  // Keep step 1's answers (they are in this page's address), add the total
  let answers = window.location.search;
  if (answers === "") {
    answers = "?";
  }
  window.location.href = "calculator-step3.html" + answers + "&activities=" + total;
});