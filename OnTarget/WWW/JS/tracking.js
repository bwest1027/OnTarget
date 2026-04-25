// eli i lowkey js put ALL the variables right here even tho theres a bunch
// i took a semi-different approach to it than i did in the targets game but not really
// i named them all super duper explicitly so its easy to find what u need to change
// comments in this one are gonna be as simpleas poosible
let trackingScore = 0;
let trackingTime = 30;
let trackingRunning = false;
let targetSize = 30;
let areaWidth = 600;
let areaHeight = 320;
let targetX = 285;
let targetY = 145;
let speedX = 0;
let speedY = 0;
let trackingTimer = null;
let trackingLoop = null;
let mouseX = 0;
let mouseY = 0;

window.onload = function () {
    setupHexInputs();
    loadSettingsIntoInputs();
    applySiteSettings();
    updateTrackingSettings();

    const area = document.getElementById("trackingArea");

    // mouse position info
    area.addEventListener("mousemove", function (e) {
        const rect = area.getBoundingClientRect();

        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    });
};

// game settings because we like customization!
function updateTrackingSettings() {
    const sizeSelect = document.getElementById("trackingSize");
    const fieldSelect = document.getElementById("trackingField");
    const timerSelect = document.getElementById("trackingTimerSelect");
    const area = document.getElementById("trackingArea");
    const target = document.getElementById("trackingTarget");

    applySiteSettings();
    if (!sizeSelect || !fieldSelect || !timerSelect || !area || !target) return;
    if (sizeSelect.value === "large") {
        targetSize = 50;
    } else if (sizeSelect.value === "medium") {
        targetSize = 30;
    } else if (sizeSelect.value === "small") {
        targetSize = 15;
    } else {
        targetSize = 4;
    }
    if (fieldSelect.value === "small") {
        areaWidth = 450;
        areaHeight = 250;
    } else if (fieldSelect.value === "medium") {
        areaWidth = 600;
        areaHeight = 320;
    } else {
        areaWidth = 900;
        areaHeight = 500;
    }
    trackingTime = parseInt(timerSelect.value);
    area.style.width = areaWidth + "px";
    area.style.height = areaHeight + "px";

    target.style.width = targetSize + "px";
    target.style.height = targetSize + "px";
    target.style.background = siteTargetColor;
    if (!trackingRunning) {
        document.getElementById("trackingTime").innerText = trackingTime;
    }
}
// start
function startTrackingGame() {
    const target = document.getElementById("trackingTarget");

    updateTrackingSettings();

    // reset
    trackingScore = 0;
    trackingRunning = true;

    // random spawn
    targetX = Math.random() * (areaWidth - targetSize);
    targetY = Math.random() * (areaHeight - targetSize);

    // random launch angle
    const speed = 3;
    const angle = Math.random() * Math.PI * 2;

    speedX = Math.cos(angle) * speed;
    speedY = Math.sin(angle) * speed;

    // reset display
    document.getElementById("trackingScore").innerText = trackingScore;
    document.getElementById("trackingTime").innerText = trackingTime;

    // target display
    target.style.display = "block";
    target.style.left = targetX + "px";
    target.style.top = targetY + "px";

    // clear out loops
    clearInterval(trackingTimer);
    clearInterval(trackingLoop);

    // timer
    trackingTimer = setInterval(function () {
        trackingTime--;
        document.getElementById("trackingTime").innerText = trackingTime;

        if (trackingTime <= 0) {
            endTrackingGame();
        }
    }, 1000);

    // loop
    trackingLoop = setInterval(function () {
        moveTarget();
        checkTracking();
    }, 20);
}

// target movement logic
function moveTarget() {
    const target = document.getElementById("trackingTarget");

    // position update
    targetX += speedX;
    targetY += speedY;

    // bounce
    if (targetX <= 0 || targetX + targetSize >= areaWidth) {
        speedX *= -1;
    }
    if (targetY <= 0 || targetY + targetSize >= areaHeight) {
        speedY *= -1;
    }

    // apply position
    target.style.left = targetX + "px";
    target.style.top = targetY + "px";
    target.style.background = siteTargetColor;
}

// check cursor
function checkTracking() {
    if (!trackingRunning) return;
    if (
        mouseX >= targetX &&
        mouseX <= targetX + targetSize &&
        mouseY >= targetY &&
        mouseY <= targetY + targetSize
    ) {
        trackingScore++;
        document.getElementById("trackingScore").innerText = trackingScore;
    }
}

// end
function endTrackingGame() {
    trackingRunning = false;
    clearInterval(trackingTimer);
    clearInterval(trackingLoop);
    document.getElementById("trackingTarget").style.display = "none";
}