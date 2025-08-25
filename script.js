// Sports Day Simulation Project
// By Vishal 🏆

// Initial score object
let score = {
  red: 0,
  blue: 0,
  green: 0,
  yellow: 0,
};

const output = document.getElementById("output");

// Utility function to log messages on screen and console
function logMessage(msg) {
  console.log(msg);
  output.innerHTML += msg + "\n";
}

// Opening Ceremony function
function OpeningCeremony(callback) {
  let countdown = 3;
  logMessage("🏁 Opening Ceremony Started!");
  const interval = setInterval(() => {
    logMessage(`Starting in ${countdown}...`);
    countdown--;
    if (countdown < 0) {
      clearInterval(interval);
      logMessage("🔥 Let the games begin!\n");
      callback(score, Race100M);
    }
  }, 1000);
}

// Race 100M function
function Race100M(score, callback) {
  setTimeout(() => {
    logMessage("🏃 Race 100M Started...");
    let times = {
      red: Math.floor(Math.random() * 6) + 10,    // 10 - 15
      blue: Math.floor(Math.random() * 6) + 10,
      green: Math.floor(Math.random() * 6) + 10,
      yellow: Math.floor(Math.random() * 6) + 10,
    };

    logMessage("Race times: " + JSON.stringify(times));

    // Sort by fastest times
    let sorted = Object.entries(times).sort((a, b) => a[1] - b[1]);

    score[sorted[0][0]] += 50; // Winner
    score[sorted[1][0]] += 25; // Runner-up

    logMessage("Updated scores after Race100M: " + JSON.stringify(score) + "\n");
    callback(score, LongJump);
  }, 3000);
}

// Long Jump function
function LongJump(score, callback) {
  setTimeout(() => {
    logMessage("🏅 Long Jump Started...");
    let colors = ["red", "blue", "green", "yellow"];
    let winner = colors[Math.floor(Math.random() * colors.length)];

    score[winner] += 150;
    logMessage(`${winner.toUpperCase()} won the Long Jump!`);
    logMessage("Updated scores after LongJump: " + JSON.stringify(score) + "\n");

    callback(score, HighJump);
  }, 2000);
}

// High Jump function
function HighJump(score, callback) {
  setTimeout(() => {
    let color = prompt("Which color secured the highest jump? (red/blue/green/yellow)");

    if (color && score[color.toLowerCase()] !== undefined) {
      score[color.toLowerCase()] += 100;
      logMessage(`${color.toUpperCase()} awarded 100 points in High Jump!`);
    } else {
      logMessage("No input or invalid color provided. Event skipped!");
    }

    logMessage("Updated scores after HighJump: " + JSON.stringify(score) + "\n");
    callback(score);
  }, 1000);
}

// Award Ceremony function
function AwardCeremony(score) {
  logMessage("🏆 Award Ceremony Started...");
  let sorted = Object.entries(score).sort((a, b) => b[1] - a[1]);

  logMessage(`1st Place: ${sorted[0][0].toUpperCase()} with ${sorted[0][1]} points`);
  logMessage(`2nd Place: ${sorted[1][0].toUpperCase()} with ${sorted[1][1]} points`);
  logMessage(`3rd Place: ${sorted[2][0].toUpperCase()} with ${sorted[2][1]} points`);
  logMessage(`4th Place: ${sorted[3][0].toUpperCase()} with ${sorted[3][1]} points`);
}

// Event starter
document.getElementById("startBtn").addEventListener("click", () => {
  output.innerHTML = ""; // Clear previous logs
  OpeningCeremony(Race100M);
});
