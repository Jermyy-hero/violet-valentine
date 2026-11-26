// Get the webpage elements
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const actions = document.getElementById("actions");
const message = document.getElementById("message");
const footerMessage = document.getElementById("footerMessage");
const heartsBackground = document.getElementById("heartsBackground");
const windowBox = document.querySelector(".window");

// Move the NO button to a random position inside its button area
function dodge() {
    const area = actions.getBoundingClientRect();
    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const maxX = Math.max(0, area.width - buttonWidth);
    const maxY = Math.max(0, area.height - buttonHeight);

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}

// Desktop: dodge when the pointer gets close
noBtn.addEventListener("mouseenter", dodge);

// Mobile: dodge when touched
noBtn.addEventListener("touchstart", (event) => {
    event.preventDefault();
    dodge();
}, { passive: false });

// YES button celebration
yesBtn.addEventListener("click", () => {
    message.innerHTML = "YAY!! I LOVE YOU ♡<br>Forever and always!";
    footerMessage.textContent = "You just made my heart happy! ♡";
    yesBtn.textContent = "I LOVE YOU ♥";
    noBtn.style.display = "none";

    windowBox.classList.remove("success");
    void windowBox.offsetWidth;
    windowBox.classList.add("success");

    for (let i = 0; i < 35; i++) {
        createHeart();
    }
});

// Create one floating heart
function createHeart() {
    const heart = document.createElement("span");
    const symbols = ["♥", "♡", "❤", "💕"];

    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.animationDuration = `${3 + Math.random() * 4}s`;
    heart.style.fontSize = `${12 + Math.random() * 20}px`;

    heartsBackground.appendChild(heart);

    window.setTimeout(() => heart.remove(), 7000);
}

// Add background hearts continuously
window.setInterval(createHeart, 450);
