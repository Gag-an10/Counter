let count = 0;
let countDisplay = document.getElementById("count");
let savedCounts = document.getElementById("saved-counts");

document.getElementById("increment-btn").addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});

document.getElementById("save-btn").addEventListener("click", () => {
  if (count > 0) {
    savedCounts.textContent += count + " - ";
    count = 0;
    countDisplay.textContent = count;
  }
});
