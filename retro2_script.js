let timer;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;
let lapCount = 0;

function startPause() {
    const startBtn = document.getElementById("startBtn");
    
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timer = setInterval(updateDisplay, 10);
        isRunning = true;
        startBtn.innerText = "Pause";
    } else {
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
        startBtn.innerText = "Start";
    }
}

function resetStopwatch() {
    clearInterval(timer);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    lapCount = 0;

    document.getElementById("display").innerText = "00:00:00";
    document.getElementById("ms-display").innerText = "00";
    document.getElementById("lap-status").innerText = "LAP 00";
    document.getElementById("startBtn").innerText = "Start";
    document.getElementById("lapRows").innerHTML = "";
}

function updateDisplay() {
    elapsedTime = Date.now() - startTime;

    let ms = Math.floor((elapsedTime % 1000) / 10);
    let sec = Math.floor((elapsedTime / 1000) % 60);
    let min = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let hr = Math.floor((elapsedTime / (1000 * 60 * 60)) % 24);

    document.getElementById("display").innerText = 
        (hr < 10 ? "0" + hr : hr) + ":" +
        (min < 10 ? "0" + min : min) + ":" +
        (sec < 10 ? "0" + sec : sec);

    document.getElementById("ms-display").innerText = (ms < 10 ? "0" + ms : ms);
}

function recordLap() {
    if (!isRunning && elapsedTime === 0) return; 
    
    lapCount++;
    document.getElementById("lap-status").innerText = `LAP ${lapCount < 10 ? '0' + lapCount : lapCount}`;
    
    const lapRows = document.getElementById("lapRows");
    const row = document.createElement("tr");
    
    let mainTime = document.getElementById("display").innerText;
    let msTime = document.getElementById("ms-display").innerText;
    
    row.innerHTML = ` <td>Lap ${lapCount < 10 ? '0' + lapCount : lapCount}</td>
        <td class="text-right">${mainTime}.${msTime}</td>`;
    
    lapRows.prepend(row);
}


function toggleLight() {
    const lcdPanel = document.getElementById("lcdPanel");
    lcdPanel.classList.toggle("light-active");
}



