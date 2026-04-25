// site variables for customization. wouldve been more of these for the other games but i have other projects going on too. everything is named as explicitly
// as possible so you shouldnt have any trouble finding things if you need to make changes
let siteTargetColor = "#ff0000";
let siteCursorColor = "#000000";
let selectedHitSound = "1";
let hitVolume = 1;

window.onload = function () {
    // settings stuff
    setupHexInputs();
    loadSettingsIntoInputs();
    applySiteSettings();

    // initialize targets game. my code was crashing and i have zero idea what i could have possibly fucked up for this to be put here. neither 
    // chatgpt or claude could figure out why it needed to be here but they told me to put it here to fix it. only the targets game had this 
    // problem so im genuinely at a loss. ANYWAYS im yapping too much. Please don't try to fix it, just leave it alone since it works
    if (typeof initClassicGame === "function") {
        initClassicGame();
    }
};

// hex code stuff
function setupHexInputs() {
    const hexInputs = ["squareColor", "bgColor", "borderColor", "cursorColor", "textColor"];

    hexInputs.forEach(function (id) {
        const input = document.getElementById(id);
        if (!input) return;

        // add a # by default
        if (input.value === "") {
            input.value = "#";
        }

        input.addEventListener("input", function () {
            let value = input.value.replace(/[^0-9a-fA-F#]/g, "");

            // force # if the dumbass deletes it
            if (!value.startsWith("#")) {
                value = "#" + value.replace(/#/g, "");
            }

            // limit to 6 additional characters so it doesnt crash the site
            value = value.substring(0, 7);
            input.value = value;
        });
    });
}

// load settings zzz boring shit
function loadSettingsIntoInputs() {
    const ids = ["bgColor", "squareColor", "borderColor", "cursorColor", "textColor", "hitSound", "hitVolume", "darkMode"];

    ids.forEach(function (id) {
        const el = document.getElementById(id);
        const saved = localStorage.getItem(id);

        if (!el || saved === null) return;

        if (el.type === "checkbox") {
            el.checked = (saved === "true");
        } else {
            el.value = saved;
        }
    });
}

// actually do stuff with the loaded settings
function applySiteSettings() {
    const body = document.body;

    // sitewide
    const bg = localStorage.getItem("bgColor");
    const text = localStorage.getItem("textColor");
    const border = localStorage.getItem("borderColor");
    const dark = localStorage.getItem("darkMode");

    // targets
    const savedTargetColor = localStorage.getItem("squareColor");
    const savedCursorColor = localStorage.getItem("cursorColor");
    const savedHitSound = localStorage.getItem("hitSound");
    const savedVolume = localStorage.getItem("hitVolume");

    // dark mode + toggle + colors
    const darkModeOn = (dark === "true");
    body.classList.toggle("dark-mode", darkModeOn);
    if (darkModeOn) {
        body.style.setProperty("--page-bg", "#1a1a1a");
        body.style.setProperty("--page-text", "#ffffff");
        body.style.setProperty("--nav-bg", "#111111");
        body.style.setProperty("--nav-text", "#ffffff");
        body.style.setProperty("--surface-bg", "#2a2a2a");
        body.style.setProperty("--surface-text", "#ffffff");
        body.style.setProperty("--border-color", "#ffffff");
        body.style.setProperty("--field-bg", "#2a2a2a");
        body.style.setProperty("--field-text", "#ffffff");
        body.style.setProperty("--link-color", "#8ab4ff");
    } 
    
    // heres the light mode stuff but no sane human being should ever use these after turning on dark mode
    else {
        body.style.setProperty("--page-bg", bg && bg !== "#" ? bg : "#ffffff");
        body.style.setProperty("--page-text", text && text !== "#" ? text : "#000000");
        body.style.setProperty("--nav-bg", "#222222");
        body.style.setProperty("--nav-text", "#ffffff");
        body.style.setProperty("--surface-bg", "#dddddd");
        body.style.setProperty("--surface-text", text && text !== "#" ? text : "#000000");
        body.style.setProperty("--border-color", border && border !== "#" ? border : "#000000");
        body.style.setProperty("--field-bg", "#ffffff");
        body.style.setProperty("--field-text", text && text !== "#" ? text : "#000000");
        body.style.setProperty("--link-color", "#0000ee");
    }

    // custom color stuff + sound and volume + dot cursor thing
    if (savedTargetColor && savedTargetColor !== "#") {
        siteTargetColor = savedTargetColor;
    } else {
        siteTargetColor = "#ff0000";
    }
    if (savedCursorColor && savedCursorColor !== "#") {
        siteCursorColor = savedCursorColor;
    } else {
        siteCursorColor = darkModeOn ? "#ffffff" : "#000000";
    }
    if (savedHitSound) {
        selectedHitSound = savedHitSound;
    }
    if (savedVolume !== null) {
        hitVolume = savedVolume / 100;
    }
    const cursor = document.getElementById("gameCursor");
    if (cursor) {
        cursor.style.background = siteCursorColor;
    }
}

// save settings
function saveSettings() {
    const ids = ["bgColor", "squareColor", "borderColor", "cursorColor", "textColor", "hitSound", "hitVolume", "darkMode"];

    ids.forEach(function (id) {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.type === "checkbox") {
            localStorage.setItem(id, el.checked);
        } else {
            localStorage.setItem(id, el.value);
        }
    });

    loadSettingsIntoInputs();
    applySiteSettings();
}