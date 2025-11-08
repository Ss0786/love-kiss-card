document.addEventListener("DOMContentLoaded", () => {
  const questionButtons = document.querySelectorAll(".question-btn");
  const revealButton = document.getElementById("reveal-btn");
  const giftSection = document.getElementById("gift-section");
  const musicPlayer = document.getElementById("music-player");
  const soundcloudFrame = document.getElementById("soundcloud-frame");
  const loveWordsContainer = document.getElementById("love-words");

  // Handle question buttons
  questionButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.textContent = "💖 Answered!";
      btn.disabled = true;

      const allAnswered = Array.from(questionButtons).every((b) => b.disabled);
      if (allAnswered) {
        revealButton.style.display = "block";
        revealButton.classList.add("pop");
      }
    });
  });

  // Reveal the gift + start music
  revealButton.addEventListener("click", () => {
    revealButton.style.display = "none";
    giftSection.style.display = "block";

    // 🌹 Autoplay SoundCloud playlist
    soundcloudFrame.src =
      "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/inder-kirat/sets/haseen-talwinder-new-song&color=%23ff3366&auto_play=true&hide_related=false&show_comments=false&show_user=false&show_reposts=false&show_teaser=false";
    musicPlayer.style.display = "block";

    startConfetti();
    showLoveWords();
  });

  // Sweet love messages with fade animation
  function showLoveWords() {
    const words = [
      "💘 You are my today and all of my tomorrows 💫",
      "💋 Every heartbeat whispers your name 💞",
      "❤️ My world begins and ends with you 🌹",
      "💖 You’re my favorite kind of forever 💫",
      "💞 When I look at you, I see my whole universe ✨",
      "💋 Sending you a thousand virtual kisses 😘"
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < words.length) {
        const line = document.createElement("p");
        line.textContent = words[index];
        line.classList.add("fade-in");
        loveWordsContainer.appendChild(line);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 4000);
  }

  // Confetti effect
  function startConfetti() {
    for (let i = 0; i < 80; i++) {
      const confetti = document.createElement("div");
      confetti.classList.add("confetti");
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.animationDuration = Math.random() * 3 + 2 + "s";
      confetti.style.backgroundColor =
        ["#ff80bf", "#ff4d88", "#ff99cc", "#ffe6f2"][Math.floor(Math.random() * 4)];
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 5000);
    }
  }
});
