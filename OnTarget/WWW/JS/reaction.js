// sorry eli, no more big section comments to help you navigate because i lost motivation to make it super pretty, text me if you have questions so i can help
// you fix any bugs you have
let ready = false;
let startTime = 0;
let timeout = null;

window.onload = function () {
    // settings
    setupHexInputs();
    loadSettingsIntoInputs();
    applySiteSettings();

    // load best score
    const best = localStorage.getItem("bestReaction");

    if (best !== null) {
        document.getElementById("bestReaction").innerText = best + " ms";
    }
};

// start ts
function startReactionGame() {
    const area = document.getElementById("reactionArea");
    const text = document.getElementById("reactionText");

    // clear timer
    clearTimeout(timeout);

    // reset
    waiting = true;
    ready = false;

    // waiting
    area.className = "waiting";
    text.innerText = "Wait for green...";

    // random delay
    timeout = setTimeout(() => {
        waiting = false;
        ready = true;

        // ready
        area.className = "ready";
        text.innerText = "CLICK!";
        startTime = Date.now();
    }, Math.random() * 3000 + 2000);
}

// click shit
function handleReactionClick() {
    const area = document.getElementById("reactionArea");
    const text = document.getElementById("reactionText");

    // too early
    if (waiting) {
        clearTimeout(timeout);
        waiting = false;

        area.className = "too-soon";
        text.innerText = "Too soon!";
        return;
    }

    // valid click. *w speed*
    if (ready) {
        const time = Date.now() - startTime;
        ready = false;

        // show result wow good job
        area.className = "";
        text.innerText = time + " ms";

        // update best if needed
        const best = localStorage.getItem("bestReaction");

        if (best === null || time < Number(best)) {
            localStorage.setItem("bestReaction", time);
            document.getElementById("bestReaction").innerText = time + " ms";
        }
    }
}