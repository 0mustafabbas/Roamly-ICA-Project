const emptyCard = document.querySelector("#itin-empty");
const content = document.querySelector("#itin-content");
const tripSelect = document.querySelector("#itin-trip");
const daysBox = document.querySelector("#itin-days");
const formTitle = document.querySelector("#itin-form-title");
const nameInput = document.querySelector("#itin-name");
const daySelect = document.querySelector("#itin-day");
const timeInput = document.querySelector("#itin-time");
const errorText = document.querySelector("#itin-error");
const saveBtn = document.querySelector("#itin-save");
const cancelBtn = document.querySelector("#itin-cancel");

const address = new URLSearchParams(window.location.search);
let trip = getTripById(address.get("id"));
if (trip === null) {
  trip = getLatestTrip();
}

let editing = null;

if (trip === null) {
  emptyCard.classList.remove("hidden");
  content.classList.add("hidden");
} else {
  fillTripSelect();
  fillDaySelect();
  showDays();
}

function fillTripSelect() {
  getTrips().forEach(function (savedTrip) {
    const option = document.createElement("option");
    option.value = savedTrip.id;
    option.textContent = `${savedTrip.destination} trip · ${savedTrip.month}`;
    tripSelect.appendChild(option);
  });
  tripSelect.value = trip.id;
}

tripSelect.addEventListener("change", function () {
  window.location.href = "itinerary.html?id=" + tripSelect.value;
});

function numberOfDays() {
  if (trip.nights < 1) {
    return 1;
  }
  return trip.nights;
}

function fillDaySelect() {
  const first = document.createElement("option");
  first.value = "";
  first.textContent = "Day";
  daySelect.appendChild(first);

  for (let day = 1; day <= numberOfDays(); day++) {
    const option = document.createElement("option");
    option.value = day;
    option.textContent = "Day " + day;
    daySelect.appendChild(option);
  }
}

function showDays() {
  daysBox.textContent = "";

  for (let day = 1; day <= numberOfDays(); day++) {
    const dayBox = document.createElement("div");
    dayBox.classList.add("itin-day");

    const dayTitle = document.createElement("p");
    dayTitle.classList.add("itin-day-title");
    dayTitle.textContent = `● Day ${day} · ${trip.destination}`;
    dayBox.appendChild(dayTitle);

    const todays = trip.activityList.filter(function (activity) {
      return Number(activity.day) === day;
    });
    todays.sort(function (a, b) {
      return String(a.time).localeCompare(String(b.time));
    });

    if (todays.length === 0) {
      const none = document.createElement("p");
      none.classList.add("muted");
      none.textContent = "No activities yet";
      dayBox.appendChild(none);
    }

    todays.forEach(function (activity) {
      dayBox.appendChild(makeActivity(activity));
    });

    daysBox.appendChild(dayBox);
  }
}

function makeActivity(activity) {
  const box = document.createElement("div");
  box.classList.add("itin-activity");

  const info = document.createElement("div");
  info.classList.add("grow");

  const name = document.createElement("p");
  name.classList.add("card-title");
  name.textContent = activity.name;

  const time = document.createElement("p");
  time.classList.add("muted");
  if (activity.time) {
    time.textContent = activity.time;
  } else {
    time.textContent = "Any time";
  }

  info.appendChild(name);
  info.appendChild(time);

  const editBtn = document.createElement("button");
  editBtn.classList.add("itin-link-btn");
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", function () {
    startEditing(activity);
  });

  const removeBtn = document.createElement("button");
  removeBtn.classList.add("itin-link-btn");
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", function () {
    trip.activityList = trip.activityList.filter(function (a) {
      return a !== activity;
    });
    updateTrip(trip);
    stopEditing();
    showDays();
  });

  box.appendChild(info);
  box.appendChild(editBtn);
  box.appendChild(removeBtn);
  return box;
}

function startEditing(activity) {
  editing = activity;
  nameInput.value = activity.name;
  daySelect.value = activity.day;
  if (activity.time) {
    timeInput.value = activity.time;
  } else {
    timeInput.value = "";
  }
  formTitle.textContent = "Edit activity";
  saveBtn.textContent = "Save changes";
  cancelBtn.classList.remove("hidden");
  errorText.classList.add("hidden");
}

function stopEditing() {
  editing = null;
  nameInput.value = "";
  daySelect.value = "";
  timeInput.value = "";
  formTitle.textContent = "Add an activity";
  saveBtn.textContent = "+ Add Activity";
  cancelBtn.classList.add("hidden");
}

cancelBtn.addEventListener("click", stopEditing);

saveBtn.addEventListener("click", function () {
  const name = nameInput.value;
  const day = daySelect.value;

  if (name === "" || day === "") {
    errorText.classList.remove("hidden");
    return;
  }
  errorText.classList.add("hidden");

  if (editing === null) {
    trip.activityList.push({ name: name, day: Number(day), time: timeInput.value, cost: 0, notes: "" });
  } else {
    editing.name = name;
    editing.day = Number(day);
    editing.time = timeInput.value;
  }

  updateTrip(trip);
  stopEditing();
  showDays();
});
