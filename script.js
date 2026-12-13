
const switchElement = document.getElementById("switch");
const mainSwitch = document.getElementById("mainSwitch");

const led = document.getElementById("led");
const message = document.getElementById("apologyMessage");
const boardScene = document.querySelector(".board-scene");

const systemStatus = document.getElementById("systemStatus");
const switchStatus = document.getElementById("switchStatus");
const ledStatus = document.getElementById("ledStatus");

const apologyWindow = document.getElementById("apologyWindow");
const questionText = document.getElementById("questionText");
const questionSubtext = document.getElementById("questionSubtext");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const timeBtn = document.getElementById("timeBtn");

const questionContent = document.getElementById("questionContent");
const successContent = document.getElementById("successContent");
const timeMessage = document.getElementById("timeMessage");

const holes = document.getElementById("holes");

let circuitOn = false;
let noClicks = 0;
let noEscaping = false;

// GENERATE BREADBOARD HOLES

for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 25; col++) {

        const x = 175 + col * 27 + row * 2;
        const y = 165 + row * 25 - col * 3.5;

        const hole = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "circle"
        );

        hole.setAttribute("cx", x);
        hole.setAttribute("cy", y);
        hole.setAttribute("r", 3.5);
        hole.setAttribute("class", "hole");

        holes.appendChild(hole);
    }
}

// CIRCUIT ACTIVATION

function activateCircuit() {

    if (circuitOn) return;

    circuitOn = true;

    switchElement.classList.add("pressed");
    led.classList.add("on");

    switchStatus.textContent = "CLOSED";
    ledStatus.textContent = "ON";

    systemStatus.textContent = "● CIRCUIT ACTIVATED";
    systemStatus.style.color = "#7cff9e";

    mainSwitch.textContent = "CIRCUIT ACTIVATED ❤️";
    mainSwitch.disabled = true;

    // Reveal apology on breadboard
    setTimeout(() => {
        message.classList.remove("hidden");
    }, 500);

    // Start camera zoom
    setTimeout(() => {
        boardScene.classList.add("zooming");
    }, 2000);

    // Show forgiveness window after zoom
    setTimeout(() => {
        apologyWindow.classList.remove("hidden");
    }, 4400);
}

// SWITCH INTERACTIONS

switchElement.addEventListener("click", activateCircuit);

switchElement.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateCircuit();
    }
});

mainSwitch.addEventListener("click", activateCircuit);


// NO BUTTON MESSAGE SEQUENCE

const messages = [
    "Please? 🥺",
    "Think about it?",
    "I love you ❤️",
    "I am really sorry, baby."
];

const subtitles = [
    "Just one little chance?",
    "Remember our good moments?",
    "You mean so much to me.",
    "I genuinely want to do better."
];

function handleNo() {

    if (noEscaping) return;

    noClicks++;

    if (noClicks <= messages.length) {

        questionText.textContent = messages[noClicks - 1];

        questionSubtext.textContent =
            subtitles[noClicks - 1];

    } else {

        questionText.textContent =
            "SYSTEM ERROR: NO BUTTON ESCAPED!";

        questionSubtext.textContent =
            "Oops... looks like it's running away! 😂";

        noEscaping = true;
        moveNoButton();
    }
}

// RANDOM NO BUTTON MOVEMENT

function moveNoButton() {

    noBtn.style.position = "fixed";
    noBtn.style.zIndex = "120";

    const maxX = Math.max(
        10,
        window.innerWidth - noBtn.offsetWidth - 20
    );

    const maxY = Math.max(
        10,
        window.innerHeight - noBtn.offsetHeight - 20
    );

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// After the message sequence, it dodges the cursor.
noBtn.addEventListener("pointerenter", () => {
    if (noEscaping) {
        moveNoButton();
    }
});

// Clicking NO advances the messages.
noBtn.addEventListener("click", handleNo);


// YES BUTTON

yesBtn.addEventListener("click", () => {

    questionContent.classList.add("hidden");

    successContent.classList.remove("hidden");

    noBtn.style.display = "none";

    document.querySelector(".popup-tag").textContent =
        "♡ CONNECTION RESTORED";

});


// RESPECTFUL ALTERNATIVE

timeBtn.addEventListener("click", () => {

    apologyWindow.classList.add("hidden");

    timeMessage.classList.remove("hidden");

});
