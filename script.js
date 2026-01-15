let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let laps = [];

const display = document.getElementById("display");
const statusText = document.getElementById("status");
const stopwatchBox = document.getElementById("stopwatch");
const lapList = document.getElementById("lapList");
const lapCount = document.getElementById("lapCount");

const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");

function formatTime(ms) {
    let milliseconds = ms % 1000;
    let seconds = Math.floor(ms / 1000) % 60;
    let minutes = Math.floor(ms / 60000) % 60;
    let hours = Math.floor(ms / 3600000);

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(milliseconds).padStart(3, "0")
    );
}

function updateDisplay() {
    display.textContent = formatTime(elapsedTime);
}

startBtn.onclick = () => {
    if (!running) {
        running = true;
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);

        statusText.textContent = "RUNNING";
        stopwatchBox.classList.add("running");
    }
};

pauseBtn.onclick = () => {
    running = false;
    clearInterval(timerInterval);
    statusText.textContent = "PAUSED";
    stopwatchBox.classList.remove("running");
};

resetBtn.onclick = () => {
    running = false;
    clearInterval(timerInterval);
    elapsedTime = 0;
    laps = [];
    updateDisplay();
    lapList.innerHTML = "";
    lapCount.textContent = "0";
    statusText.textContent = "STOPPED";
    stopwatchBox.classList.remove("running");
};

lapBtn.onclick = () => {
    if (!running) return;

    laps.push(elapsedTime);
    lapCount.textContent = laps.length;
    renderLaps();
};

function renderLaps() {
    lapList.innerHTML = "";

    let fastest = Math.min(...laps);
    let slowest = Math.max(...laps);

    laps.forEach((lap, index) => {
        const li = document.createElement("li");
        li.textContent = `Lap ${index + 1}: ${formatTime(lap)}`;

        if (lap === fastest) li.classList.add("fastest");
        if (lap === slowest) li.classList.add("slowest");

        lapList.appendChild(li);
    });
}

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "s") startBtn.click();
    if (e.key.toLowerCase() === "p") pauseBtn.click();
    if (e.key.toLowerCase() === "r") resetBtn.click();
    if (e.key.toLowerCase() === "l") lapBtn.click();
});
