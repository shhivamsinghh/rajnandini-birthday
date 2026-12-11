const beginButton = document.getElementById("beginButton");
const countdownScreen = document.getElementById("countdownScreen");
const countdownNumber = document.getElementById("countdownNumber");
const countdownCaption = document.getElementById("countdownCaption");
const mainContent = document.getElementById("mainContent");
const birthdayMusic = document.getElementById("birthdayMusic");
const musicToggle = document.getElementById("musicToggle");

let musicStarted = false;

beginButton.addEventListener("click", () => {
  beginButton.disabled = true;
  beginButton.textContent = "Here we go… ♡";
  let count = 3;
  countdownNumber.textContent = count;
  countdownCaption.textContent = "Take a deep breath…";

  const timer = setInterval(async () => {
    count -= 1;
    if (count > 0) {
      countdownNumber.textContent = count;
      countdownCaption.textContent = count === 2 ? "Almost there…" : "Get ready…";
    } else {
      clearInterval(timer);
      countdownNumber.textContent = "♡";
      countdownCaption.textContent = "Happy Birthday, Rajnandini!";
      mainContent.classList.remove("locked");
      countdownScreen.classList.add("dismissed");
      window.scrollTo({ top: 0, behavior: "instant" });
      launchSparkles(28);
      try {
        await birthdayMusic.play();
        musicStarted = true;
        musicToggle.hidden = false;
        musicToggle.innerHTML = "♫ <span>Music on</span>";
      } catch (error) {
        // If the browser blocks playback, the visible music control lets her start it.
        musicToggle.hidden = false;
        musicToggle.innerHTML = "♫ <span>Play music</span>";
        showToast("Tap the music button to start the song ♡");
      }
    }
  }, 1000);
});

musicToggle.addEventListener("click", async () => {
  if (birthdayMusic.paused) {
    try {
      await birthdayMusic.play();
      musicStarted = true;
      musicToggle.innerHTML = "♫ <span>Music on</span>";
    } catch {
      showToast("Couldn't play the music file. Check assets/music.mp3");
    }
  } else {
    birthdayMusic.pause();
    musicToggle.innerHTML = "♫ <span>Music off</span>";
  }
});

const envelope = document.getElementById("envelope");
const letterPaper = document.getElementById("letterPaper");
envelope.addEventListener("click", () => {
  envelope.hidden = true;
  letterPaper.hidden = false;
  launchSparkles(10);
});
document.getElementById("closeLetter").addEventListener("click", () => {
  letterPaper.hidden = true;
  envelope.hidden = false;
});

document.querySelectorAll(".photo-button").forEach((button) => {
  button.addEventListener("click", () => {
    const img = button.querySelector("img");
    if (!img || !img.complete || img.naturalWidth === 0) {
      showToast("Add your farewell photo in the assets folder first ♡");
      return;
    }
    document.getElementById("lightboxImage").src = img.src;
    document.getElementById("lightbox").hidden = false;
  });
});
function closeLightbox() {
  document.getElementById("lightbox").hidden = true;
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightbox").addEventListener("click", (event) => {
  if (event.target.id === "lightbox") closeLightbox();
});

const hindiTeam = document.getElementById("hindiTeam");
const computerTeam = document.getElementById("computerTeam");
const rivalryResponse = document.getElementById("rivalryResponse");
const hindiScoreEl = document.getElementById("hindiScore");
const computerScoreEl = document.getElementById("computerScore");
let hindiScore = 0;
let computerScore = 0;
let rivalryTurns = 0;

const hindiReplies = [
  "A strong choice. Rajnandini's Hindi defence team is not backing down. 📚",
  "The Hindi side has presented its case with full confidence. Very on-brand. 😂",
  "Beautiful words, stronger arguments… apparently. 😭"
];
const computerReplies = [
  "A bold choice. The Computer team would like to submit some code as evidence. 💻",
  "Logic detected. Hindi team is preparing a dramatic counter-argument. 😂",
  "The code compiles, but does the argument? We may never know. 😭"
];

function chooseRivalryTeam(team) {
  rivalryTurns++;
  if (team === "hindi") {
    hindiScore++;
    hindiScoreEl.textContent = hindiScore;
    hindiTeam.classList.add("selected");
    computerTeam.classList.remove("selected");
    rivalryResponse.textContent = hindiReplies[(hindiScore - 1) % hindiReplies.length];
  } else {
    computerScore++;
    computerScoreEl.textContent = computerScore;
    computerTeam.classList.add("selected");
    hindiTeam.classList.remove("selected");
    rivalryResponse.textContent = computerReplies[(computerScore - 1) % computerReplies.length];
  }
  if (rivalryTurns >= 3) {
    rivalryResponse.textContent = "Three rounds in and neither side has surrendered. Typical you two. 😂 Friendship wins; the subject war lives on. ♡";
  }
}
hindiTeam.addEventListener("click", () => chooseRivalryTeam("hindi"));
computerTeam.addEventListener("click", () => chooseRivalryTeam("computer"));
document.getElementById("rivalryReset").addEventListener("click", () => {
  hindiScore = 0;
  computerScore = 0;
  rivalryTurns = 0;
  hindiScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  hindiTeam.classList.remove("selected");
  computerTeam.classList.remove("selected");
  rivalryResponse.textContent = "The debate is officially open…";
});

const quizQuestions = [
  {
    question: "Who usually wins our arguments?",
    answers: ["Me, obviously", "Rajnandini. Unfortunately. 😂", "The person who talks louder"],
    replies: ["Confidence is admirable. Evidence is pending. 😭", "Correct. The court recognises the undefeated champion.", "A very diplomatic answer. Very suspicious."]
  },
  {
    question: "What does 'Head Girl energy' mean?",
    answers: ["Being responsible", "Being in charge", "Both, with extra attitude 👑"],
    replies: ["True. You do have your moments.", "You said it, not me. 😂", "Exactly. The crown is practically permanent."]
  },
  {
    question: "What should the next year bring?",
    answers: ["Success and good grades", "Happiness and adventures", "All of the above, obviously"],
    replies: ["Absolutely. Keep reaching higher!", "And plenty of memories to collect.", "The only acceptable answer. 💗"]
  }
];
let quizIndex = 0;
function renderQuiz() {
  const q = quizQuestions[quizIndex];
  document.getElementById("quizCount").textContent = `QUESTION ${quizIndex + 1} / ${quizQuestions.length}`;
  document.getElementById("quizQuestion").textContent = q.question;
  document.getElementById("quizResult").textContent = "";
  document.getElementById("nextQuestion").hidden = true;
  const options = document.getElementById("quizOptions");
  options.innerHTML = "";
  q.answers.forEach((answer, i) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.textContent = answer;
    button.addEventListener("click", () => {
      options.querySelectorAll("button").forEach(b => b.disabled = true);
      button.classList.add("selected");
      document.getElementById("quizResult").textContent = q.replies[i];
      document.getElementById("nextQuestion").hidden = false;
    });
    options.appendChild(button);
  });
}
renderQuiz();
document.getElementById("nextQuestion").addEventListener("click", () => {
  quizIndex = (quizIndex + 1) % quizQuestions.length;
  renderQuiz();
});

const noButton = document.getElementById("noButton");
let dodgeCount = 0;
noButton.addEventListener("click", () => {
  dodgeCount++;
  const messages = [
    "That was a very predictable answer. 😂",
    "The button is starting to disagree with you.",
    "Even the website knows you're avoiding the truth.",
    "Fine. You win. As usual. 🙄"
  ];
  document.getElementById("runawayMessage").textContent = messages[Math.min(dodgeCount - 1, messages.length - 1)];
  if (dodgeCount < 4) {
    const x = Math.round((Math.random() * 100) - 50);
    const y = Math.round((Math.random() * 36) - 18);
    noButton.style.transform = `translate(${x}px, ${y}px)`;
  }
});
document.getElementById("yesButton").addEventListener("click", () => {
  document.getElementById("runawayMessage").textContent = "Screenshot this. A historic admission has been made. 😭💗";
  launchSparkles(12);
});

const compliments = [
  "Your confidence enters the room before you do. 👑",
  "That bold personality? Never lose it.",
  "Brains, charm and a little bit of mischief. Quite a combination.",
  "You work hard, aim high, and make it look effortless.",
  "Your smile deserves its own appreciation post. ♡",
  "You have a way of making people remember you.",
  "Cute, clever, and confidently impossible to argue with. 😂",
  "Never underestimate how much your presence brightens a room."
];
let complimentIndex = 0;
document.getElementById("complimentButton").addEventListener("click", () => {
  complimentIndex = (complimentIndex + 1) % compliments.length;
  const text = document.getElementById("complimentText");
  text.animate([{opacity:0, transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}], {duration:350});
  text.textContent = compliments[complimentIndex];
  launchSparkles(5);
});

let cakeClicked = false;
document.getElementById("cakeButton").addEventListener("click", () => {
  if (cakeClicked) return;
  cakeClicked = true;
  document.getElementById("cakeButton").classList.add("blown");
  document.getElementById("cakeMessage").textContent = "Wish made! May this year be your brightest one yet. ✨";
  launchConfetti(100);
});

let secretClicks = 0;
document.getElementById("easterEgg").addEventListener("click", () => {
  secretClicks++;
  if (secretClicks >= 5) {
    document.getElementById("secretMessage").textContent = "P.S. You're genuinely one of a kind. Don't let the world convince you otherwise. ♡";
    launchSparkles(20);
    secretClicks = 0;
  } else {
    document.getElementById("secretMessage").textContent = `A secret is hiding… ${5 - secretClicks} more taps.`;
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

function launchSparkles(amount = 12) {
  const layer = document.getElementById("sparkleLayer");
  const symbols = ["♡", "✦", "✧", "♥"];
  for (let i = 0; i < amount; i++) {
    const spark = document.createElement("span");
    spark.className = "floating-sparkle";
    spark.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.bottom = `${Math.random() * 12}%`;
    spark.style.fontSize = `${12 + Math.random() * 18}px`;
    spark.style.animationDuration = `${2.8 + Math.random() * 2.2}s`;
    layer.appendChild(spark);
    setTimeout(() => spark.remove(), 5200);
  }
}
function launchConfetti(amount = 80) {
  const layer = document.getElementById("sparkleLayer");
  const symbols = ["✦", "♡", "🎉", "✨", "♥"];
  for (let i = 0; i < amount; i++) {
    const bit = document.createElement("span");
    bit.className = "floating-sparkle";
    bit.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.bottom = `${Math.random() * 30}%`;
    bit.style.fontSize = `${12 + Math.random() * 20}px`;
    bit.style.animationDuration = `${2 + Math.random() * 2.5}s`;
    layer.appendChild(bit);
    setTimeout(() => bit.remove(), 5000);
  }
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}
