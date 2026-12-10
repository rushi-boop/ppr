
const pages = document.querySelectorAll(".page");
const counter = document.getElementById("counter");
const hearts = document.getElementById("hearts");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");
const answers = document.querySelector(".answers");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let currentPage = 0;
let noClicks = 0;

// Music
async function startMusic() {
  try {
    await music.play();
    musicBtn.textContent = "♫ Music ON";
  } catch (error) {
    musicBtn.textContent = "♫ Tap for Music";
  }
}

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    await startMusic();
  } else {
    music.pause();
    musicBtn.textContent = "♫ Music OFF";
  }
});

// Page Navigation
function showPage(index) {
  if (index < 0 || index >= pages.length) return;

  pages[currentPage].classList.remove("active");
  currentPage = index;
  pages[currentPage].classList.add("active");

  counter.textContent =
    `${currentPage + 1} / ${pages.length}`;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    startMusic();
    showPage(currentPage + 1);
  });
});

document.querySelectorAll(".back").forEach(button => {
  button.addEventListener("click", () => {
    showPage(currentPage - 1);
  });
});

// Floating Hearts
function createHeart() {
  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize =
    (12 + Math.random() * 18) + "px";

  heart.style.animationDuration =
    (4 + Math.random() * 5) + "s";

  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

setInterval(createHeart, 450);

// YES Button
yesBtn.addEventListener("click", () => {
  response.textContent =
    "Thank you for giving me a chance ❤️";

  showPage(pages.length - 1);

  for (let i = 0; i < 25; i++) {
    setTimeout(createHeart, i * 100);
  }
});

// NO Button - Swap Positions
noBtn.addEventListener("click", () => {
  noClicks++;

  answers.classList.toggle("swapped");

  response.textContent =
    "It's okay. Your choice always matters ♡";
});

// Restart
document.getElementById("restartBtn")
  .addEventListener("click", () => {

    noClicks = 0;

    answers.classList.remove("swapped");
    response.textContent = "";

    showPage(0);
  });

 
