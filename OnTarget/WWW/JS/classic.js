// hey eli, i made big ass comments so u can see each individual section of the code. I was gonna make all the files like this but it got way
// too time consuming for little reason since ik youre smart enough to read the other code i wrote LOL

// ------------------------------------------------ //
// targets game variables
// ------------------------------------------------ //

let score = 0;
let time = 10;
let size = 30;
let areaWidth = 500;
let areaHeight = 300;
let timerInterval = null;
let gameRunning = false;
let hitAudio = null;

// ------------------------------------------------ //
// classic game startup
// ------------------------------------------------ //

function initClassicGame() {
    applySiteSettings();
    updateGameSettings();
    setupGameCursor();
    setupHitAudio();
}

// ------------------------------------------------ //
// hit sound setup
// ------------------------------------------------ //

function setupHitAudio() {
    hitAudio = new Audio("Audio/" + selectedHitSound + ".ogg");
    hitAudio.preload = "auto";
    hitAudio.volume = hitVolume;
}

// hit sound (both of them were ripped straight from my osu skin)
function playHitSound() {
    if (!hitAudio) {
        setupHitAudio();
    }

    hitAudio.currentTime = 0;
    hitAudio.volume = hitVolume;
    hitAudio.play();
}

// ------------------------------------------------ //
// custom cursor setup
// ------------------------------------------------ //

function setupGameCursor() {
    const area = document.getElementById("gameArea");
    if (!area) return;

    let cursor = document.getElementById("gameCursor");

    // make the dumbass dot
    if (!cursor) {
        cursor = document.createElement("div");
        cursor.id = "gameCursor";
        area.appendChild(cursor);
    }

    // custom color for colorblind folks like me :D
    cursor.style.background = siteCursorColor;

    // logic to link ts circle to the mouse + hiding it to make it look like a custom cursor
    area.addEventListener("mousemove", function (e) {
        if (!gameRunning) return;

        const rect = area.getBoundingClientRect();
        cursor.style.left = (e.clientX - rect.left) + "px";
        cursor.style.top = (e.clientY - rect.top) + "px";
        cursor.style.display = "block";
    });

    area.addEventListener("mouseleave", function () {
        cursor.style.display = "none";
    });
}

// ------------------------------------------------ //
// update game settings from dropdowns
// ------------------------------------------------ //

function updateGameSettings() {
    const diff = document.getElementById("difficulty");
    const field = document.getElementById("field");
    const timer = document.getElementById("timer");
    const area = document.getElementById("gameArea");

    applySiteSettings();
    setupHitAudio();

    if (!diff || !field || !timer || !area) return;

    // target sizes
    if (diff.value === "large") size = 50;
    else if (diff.value === "medium") size = 30;
    else if (diff.value === "small") size = 15;
    else size = 4;

    // field sizes
    if (field.value === "small") {
        areaWidth = 450;
        areaHeight = 250;
    } else if (field.value === "medium") {
        areaWidth = 600;
        areaHeight = 320;
    } else {
        areaWidth = 900;
        areaHeight = 500;
    }

    // timer lengths
    time = parseInt(timer.value);

    // (actually change the size using the stuff above, i forgot to make this before the timer and im too lazy to move it)
    area.style.width = areaWidth + "px";
    area.style.height = areaHeight + "px";

    if (!gameRunning) {
        document.getElementById("time").innerText = time;
    }
}

// ------------------------------------------------ //
// start game
// ------------------------------------------------ //

function startGame() {
    updateGameSettings();

    score = 0;
    gameRunning = true;

    document.getElementById("score").innerText = score;
    document.getElementById("time").innerText = time;

    spawn();

    // clear timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    // countdown
    timerInterval = setInterval(function () {
        time--;
        document.getElementById("time").innerText = time;

        // end the game
        if (time <= 0) {
            clearInterval(timerInterval);
            gameRunning = false;

            const area = document.getElementById("gameArea");
            area.innerHTML = "";
            setupGameCursor();

            alert("Game Over! Score: " + score);
        }
    }, 1000);
}

// ------------------------------------------------ //
// spawn target
// ------------------------------------------------ //

function spawn() {
    const area = document.getElementById("gameArea");
    let cursor = document.getElementById("gameCursor");

    // target spawn logic, way too much work for what its worth
    const t = document.createElement("div");
    t.className = "target";
    t.style.width = size + "px";
    t.style.height = size + "px";
    t.style.background = siteTargetColor;
    t.style.position = "absolute";
    t.style.top = Math.random() * (areaHeight - size) + "px";
    t.style.left = Math.random() * (areaWidth - size) + "px";

    // target destruction hell yeah
    t.onclick = function () {
        score++;
        document.getElementById("score").innerText = score;
        playHitSound();
        spawn();
    };
    area.innerHTML = "";

    // reapply cursor if they somehow broke it (i dont think its breakable but chatgpt suggested it as a failsafe and i fw it)
    if (!cursor) {
        cursor = document.createElement("div");
        cursor.id = "gameCursor";
    }
    // reapply cursor stuff color if needed
    cursor.style.background = siteCursorColor;
    area.appendChild(cursor);
    area.appendChild(t);
}