// Main timer variables
let currentTime = 0;
let timerId = null;

const maxTime = 30;
const stepTime = 3;
const totalSteps = 10;

const timeDisplay = document.getElementById("timeDisplay");
const stepDisplay = document.getElementById("stepDisplay");
const miniStep = document.getElementById("miniStep");
const progressRing = document.getElementById("progressRing");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const timelineItems = document.querySelectorAll(".timeline-item");

// This function updates all visible timer parts
function updateDisplay() {
  const currentStep = currentTime / stepTime;
  const progressPercent = (currentTime / maxTime) * 100;
  const progressDegree = (progressPercent / 100) * 360;

  timeDisplay.textContent = currentTime + "s";
  stepDisplay.textContent = "Step " + currentStep + " of " + totalSteps;
  miniStep.textContent = "Step " + currentStep + " of " + totalSteps;

  // conic-gradient creates the circular progress ring
  progressRing.style.background = "conic-gradient(#ff8fb5 " + progressDegree + "deg, #eeeeee " + progressDegree + "deg)";

  updateTimeline(currentStep);
}

// This function changes the timeline dots based on the current step
function updateTimeline(currentStep) {
  timelineItems.forEach(function(item, index) {
    item.classList.remove("done");
    item.classList.remove("current");

    if (index < currentStep) {
      item.classList.add("done");
    }

    if (index === currentStep) {
      item.classList.add("current");
    }
  });
}

// Start button function
function startTimer() {
  // This prevents multiple intervals from running together
  if (timerId !== null) {
    return;
  }

  // If already at 30, start should not increase more
  if (currentTime >= maxTime) {
    return;
  }

  timerId = setInterval(function() {
    currentTime = currentTime + stepTime;

    if (currentTime >= maxTime) {
      currentTime = maxTime;
      stopTimer();
    }

    updateDisplay();
  }, 3000);
}

// Stop button function
function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// Reset button function
function resetTimer() {
  stopTimer();
  currentTime = 0;
  updateDisplay();
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);

// Initial page display
updateDisplay();
