let count = 0;
const countSpan = document.getElementById("count");
const incrementButton = document.getElementById("increment");
const decrementButton = document.getElementById("decrement");
const resetButton = document.getElementById("reset");

incrementButton.addEventListener("click", () => {
  if (count >= 0) {
    count++;
    countSpan.textContent = count;
  }
});

decrementButton.addEventListener("click", () => {
  if (count > 0) {
    count--;
    countSpan.textContent = count;
  }
});

resetButton.addEventListener("click", () => {
  count = 0;
  countSpan.textContent = count;
});
