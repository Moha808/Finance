const rainbowColors = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "indigo",
  "violet",
];

// Variable to keep track of seconds remaining
let secondsLeft = 60;

// Function to generate a random number and update the display
function updateFinancialResult() {
  // 1. Generate a random number between 1 and 1000
  const randomNumber = Math.floor(Math.random() * 1000) + 1;

  // 2. Format the number as currency (e.g., $123.00)
  const balanceElement = document.getElementById("balance");
  balanceElement.innerText = "$" + randomNumber.toFixed(2);

  // 3. Pick a random color from the rainbowColors array
  const randomColorIndex = Math.floor(Math.random() * rainbowColors.length);
  const newColor = rainbowColors[randomColorIndex];

  // 4. Update the text color of the balance
  balanceElement.style.color = newColor;

  // 5. Update the background color of the page
  // We use a slightly lighter version or just the color itself
  // To make it look better, we can set the body background
  document.body.style.backgroundColor = newColor;

  // Log to console so we can see it's working
  console.log(
    "Updated balance to: $" + randomNumber + " with color: " + newColor,
  );
}

// Function to update the countdown timer every second
function startCountdown() {
  const timerElement = document.getElementById("timer");

  // Create an interval that runs every 1 second (1000ms)
  setInterval(function () {
    // Decrease the seconds left by 1
    secondsLeft--;

    // If seconds reach 0, update the balance and reset the timer
    if (secondsLeft < 0) {
      updateFinancialResult();
      secondsLeft = 60;
    }

    // Update the text on the screen
    timerElement.innerText = "Next update in: " + secondsLeft + "s";
  }, 1000);
}

// Run the balance update once immediately when the page loads
updateFinancialResult();

// Start the countdown timer
startCountdown();
