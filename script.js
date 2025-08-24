function enterSite() {
    document.querySelector(".container").style.display = "none";
    document.querySelector(".surprise").style.display = "block";
  
    // Play music 🎶
    const song = document.getElementById("birthdaySong");
    song.play().catch(err => console.log("Autoplay blocked:", err));
  
    // Confetti burst
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 }
    });
  
    // Repeat small confetti
    setInterval(() => {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.8 }
      });
    }, 2000);
  }
  
  // Music Play / Stop Button
  const musicBtn = document.getElementById("musicBtn");
  const song = document.getElementById("birthdaySong");
  
  musicBtn.addEventListener("click", () => {
    if (song.paused) {
      song.play();
      musicBtn.textContent = "🔊 Stop Music";
    } else {
      song.pause();
      musicBtn.textContent = "🎵 Play Music";
    }
  });
// Slideshow Modal
const modal = document.getElementById("slideshowModal");
const modalImg = document.getElementById("modalImg");
const captionText = document.getElementById("caption");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".photos img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
    captionText.innerHTML = img.alt;
  });
});

closeBtn.onclick = function() {
  modal.style.display = "none";
};

// Close modal on background click
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};
  