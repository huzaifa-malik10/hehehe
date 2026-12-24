
const loadingScreen = document.getElementById("loadingScreen");
const progressBar = document.getElementById("progressBar");
const loadingPercent = document.getElementById("loadingPercent");
const mainContent = document.getElementById("mainContent");

const envelope = document.getElementById("envelope");
const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");
const deliveryText = document.getElementById("deliveryText");

const letterInvitation = document.getElementById("letterInvitation");
const readLetterBtn = document.getElementById("readLetterBtn");
const letterSection = document.getElementById("letterSection");

const decorations = document.getElementById("decorations");

let progress = 0;

const loadingInterval = setInterval(() => {

  progress += Math.floor(Math.random() * 5) + 2;

  if (progress >= 100) {

    progress = 100;

    clearInterval(loadingInterval);

    setTimeout(() => {

      loadingScreen.classList.add("hide");
      mainContent.classList.add("show");

    }, 500);

  }

  progressBar.style.width = progress + "%";
  loadingPercent.textContent = progress + "%";

}, 100);

openEnvelopeBtn.addEventListener("click", () => {

  if (envelope.classList.contains("open")) {
    return;
  }

  envelope.classList.add("open");

  openEnvelopeBtn.disabled = true;
  openEnvelopeBtn.textContent = "Opening your delivery...";

  deliveryText.textContent =
    "Juju is delivering your surprise! 🐰";

  for (let i = 0; i < 25; i++) {

    createDecoration(true);

  }


  setTimeout(() => {

    deliveryText.textContent =
      "Delivery successful! Yungi approves. 🐱";

    letterInvitation.classList.add("show");

    openEnvelopeBtn.style.display = "none";

  }, 1000);

});

readLetterBtn.addEventListener("click", () => {

  letterSection.classList.add("visible");

  letterSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  readLetterBtn.textContent = "Letter delivered ♡";
  readLetterBtn.disabled = true;

});

const decorationSymbols = [
  "✿",
  "♡",
  "✧",
  "🌸",
  "⭐",
  "✨"
];

function createDecoration(burst = false) {

  const decoration = document.createElement("span");

  decoration.classList.add("decoration");

  decoration.textContent =
    decorationSymbols[
      Math.floor(Math.random() * decorationSymbols.length)
    ];

  decoration.style.left =
    Math.random() * 100 + "%";

  decoration.style.bottom =
    burst ? "35%" : "0px";

  decoration.style.fontSize =
    Math.random() * 15 + 12 + "px";

  decoration.style.animationDuration =
    burst
      ? Math.random() * 2 + 2 + "s"
      : Math.random() * 5 + 5 + "s";

  decorations.appendChild(decoration);

  setTimeout(() => {

    decoration.remove();

  }, burst ? 4500 : 11000);

}

setInterval(() => {

  createDecoration();

}, 650);

for (let i = 0; i < 12; i++) {

  setTimeout(() => {

    createDecoration();

  }, i * 250);

}
