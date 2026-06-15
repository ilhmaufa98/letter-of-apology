const music = document.getElementById("bgMusic");
const extraMessage = document.getElementById("extraMessage");
const statusText = document.getElementById("status");

function showMessage() {
  extraMessage.classList.remove("hidden");

  music.play()
    .then(() => {
      statusText.innerHTML = "🎶 Bruno Mars - When I Was Your Man";
    })
    .catch(() => {
      statusText.innerHTML = "Klik tombol sekali lagi untuk memutar lagu 🎵";
    });
}

function goBack() {
  extraMessage.classList.add("hidden");

  music.pause();
  music.currentTime = 0;

  statusText.innerHTML = "";
}

const flowers = ["🌸", "🌺", "🌷", "🌹", "🌼", "💮", "🪷", "🍃", "✨", "🤍", "💕"];

function createFlower() {
  const flower = document.createElement("div");
  flower.classList.add("flower");

  flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
  flower.style.left = Math.random() * 100 + "vw";
  flower.style.fontSize = (Math.random() * 18 + 20) + "px";
  flower.style.animationDuration = (Math.random() * 4 + 4) + "s";
  flower.style.opacity = Math.random() * 0.5 + 0.5;

  document.body.appendChild(flower);

  setTimeout(() => {
    flower.remove();
  }, 9000);
}

setInterval(createFlower, 260);