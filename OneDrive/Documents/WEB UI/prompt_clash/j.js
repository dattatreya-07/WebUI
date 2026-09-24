/* =========================================
   SUCCESS CRACKER + CONFETTI
   ========================================= */

function celebrateSuccess() {
  const celebration = document.getElementById("celebration");
  const cracker = celebration.querySelector(".cracker-burst");
  const button = document.getElementById("validateBtn");

  // Clear previous particles
  cracker.querySelectorAll(".confetti-piece").forEach(el => el.remove());

  // Activate celebration
  celebration.classList.remove("active");

  // Force browser reflow so animation can restart
  void celebration.offsetWidth;

  celebration.classList.add("active");

  // Animate validation button
  button.classList.add("success");

  // Create random confetti
  const confettiCount = 45;

  for (let i = 0; i < confettiCount; i++) {
    const piece = document.createElement("span");

    piece.className = "confetti-piece";

    const angle = Math.random() * Math.PI * 2;
    const distance = 150 + Math.random() * 350;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    piece.style.setProperty("--cx", `${x}px`);
    piece.style.setProperty("--cy", `${y}px`);
    piece.style.setProperty(
      "--rotate",
      `${Math.random() * 720 - 360}deg`
    );

    piece.style.animationDelay =
      `${Math.random() * 180}ms`;

    piece.style.transformOrigin = "center";

    cracker.appendChild(piece);
  }

  // Remove celebration after animation
  setTimeout(() => {
    celebration.classList.remove("active");
    button.classList.remove("success");
  }, 1800);
}