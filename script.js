const typingElement = document.getElementById('typing-text');
const phrases = [
  "Frontend Developer 💻",
  "Bootstrap Enthusiast ⚛️",
  "Creative Coder ✨",
  "UI/UX Lover 🎨",
  "React"
];

let phraseIndex = 0;
let charIndex = 0;
let currentPhrase = '';
let isDeleting = false;

function typeEffect() {
  if (phraseIndex >= phrases.length) phraseIndex = 0;
  currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typingElement.textContent = currentPhrase.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      phraseIndex++;
    }
  } else {
    typingElement.textContent = currentPhrase.substring(0, charIndex++);
    if (charIndex > currentPhrase.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  }
  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();
