var remainingSeconds = 0;
var countdownInterval = null;

function formatTime(totalSeconds) {
  var minutes = Math.floor(totalSeconds / 60);
  var seconds = totalSeconds % 60;

  return (
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0")
  );
}

function updateTimeRemaining() {
  var heading = document.getElementById("timeRemaining");
  heading.innerText = "Time Remaining: " + formatTime(remainingSeconds);
}

function ringAlarm() {
  document.body.classList.add("alarm-active");
  document.body.style.backgroundColor = "red";
  playAlarm();
}

function setAlarm() {
  if (countdownInterval !== null) {
    window.clearInterval(countdownInterval);
    countdownInterval = null;
  }

  document.body.classList.remove("alarm-active");
  document.body.style.backgroundColor = "";
  var input = document.getElementById("alarmSet");
  var inputSeconds = Number(input.value);

  remainingSeconds =
    Number.isFinite(inputSeconds) && inputSeconds >= 0
      ? Math.floor(inputSeconds)
      : 0;

  updateTimeRemaining();

  if (remainingSeconds === 0) {
    ringAlarm();
    return;
  }

  countdownInterval = window.setInterval(() => {
    remainingSeconds -= 1;

    if (remainingSeconds <= 0) {
      remainingSeconds = 0;
      updateTimeRemaining();
      window.clearInterval(countdownInterval);
      countdownInterval = null;
      ringAlarm();
      return;
    }

    updateTimeRemaining();
  }, 1000);
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");
audio.loop = true;

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
  document.body.classList.remove("alarm-active");
  document.body.style.backgroundColor = "";
}

window.onload = setup;
