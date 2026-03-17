// Typing Effect
const text = "19.03.20 🪐☄️\nEn Maharani Intha World La Entry Aana Naal...";
let i = 0;

function typingEffect() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typingEffect, 80);
  }
}

if (document.getElementById("typing")) {
  typingEffect();
}

// Go to next page
function goNext() {
  window.location.href = "surprise.html";
}

// Play Music
function playMusic() {
  const music = document.getElementById("bgmusic");
  music.play();
}
function funAlert(){
  alert("Warning ⚠️\nThis girl is officially owned by Kowsik 😎❤️");
}
let score = 0;

function openGame() {
  document.getElementById("gameArea").style.display = "block";
  moveHeart();
}

function moveHeart() {
  const heart = document.getElementById("heart");
  const gameArea = document.querySelector(".game-area");

  const x = Math.random() * (gameArea.clientWidth - 40);
  const y = Math.random() * (gameArea.clientHeight - 40);

  heart.style.left = x + "px";
  heart.style.top = y + "px";
}

document.addEventListener("click", function(e) {
  if (e.target.id === "heart") {
    score++;
    document.getElementById("score").innerText = score;
    moveHeart();

    if (score === 5) {
      alert("You caught my heart fully Mayiluu 😘❤️");
    }
  }
});


