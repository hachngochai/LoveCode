// ======================
// 1. Hỏi tên người dùng
// ======================
let userName = localStorage.getItem("userName");

if (!userName) {
  userName = prompt("Nhập tên của bạn nhé 💖") || "bạn";
  localStorage.setItem("userName", userName);
}

// Khi trang đã load xong, hiển thị tên
window.addEventListener("DOMContentLoaded", () => {
  const nameDisplay = document.getElementById("userNameDisplay");
  if (nameDisplay) nameDisplay.textContent = userName;
});

// ======================
// 2. Lời chúc & hiệu ứng
// ======================
const messages = [
  { img: "./assets/a1.jpg", text: "Chúc [Tên] luôn vui vẻ, xinh đẹp và ngập tràn yêu thương!" },
  { img: "./assets/a2.jpg", text: "Mỗi ngày của [Tên] đều là một đoá hoa nở rộ." },
  { img: "./assets/a3.jpg", text: "Cảm ơn [Tên] vì đã luôn mạnh mẽ và tuyệt vời như thế!" },
  { img: "./assets/a4.jpg", text: "Chúc [Tên] một ngày 20/10 thật hạnh phúc và trọn vẹn!" },
  { img: "./assets/a5.jpg", text: "[Tên] là món quà tuyệt vời nhất mà cuộc sống mang lại!" }
];

let currentMessageIndex = 0;
const popup = document.getElementById("popup");
const overlay = document.getElementById("overlay");
const popupImage = document.getElementById("popupImage");
const popupMessage = document.getElementById("popupMessage");
const centerText = document.getElementById("centerText");

const letterImages = [
  "./assets/letters.png",
  "./assets/q3.png",
  "./assets/h1.png",
  "./assets/h3.png",
  "./assets/t2.png",
  "./assets/t5.png",
];

// ======================
// 3. Hiệu ứng tim nổ
// ======================
function createHeartExplosion(x, y) {
  const hearts = ['💗'];
  const numHearts = 12;

  for (let i = 0; i < numHearts; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    const angle = (Math.PI * 2 / numHearts) * i;
    const distance = Math.random() * 80 + 40;

    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
    heart.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
    heart.style.fontSize = (Math.random() * 10 + 20) + 'px';

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2000);
  }
}

// ======================
// 4. Hiệu ứng thư rơi
// ======================
function createFallingLetter() {
  const letter = document.createElement("img");
  const randomImage = letterImages[Math.floor(Math.random() * letterImages.length)];
  letter.src = randomImage;
  letter.classList.add("falling-letter");
  letter.style.left = Math.random() * (window.innerWidth - 50) + "px";
  letter.addEventListener("click", (e) => {
    createHeartExplosion(e.clientX, e.clientY);
    letter.classList.add('letter-clicked');
    setTimeout(() => showPopup(), 300);
  });
  document.body.appendChild(letter);
  setTimeout(() => letter.remove(), 8000);
}

// ======================
// 5. Hiển thị popup chúc
// ======================
function showPopup() {
  const message = messages[currentMessageIndex];
  popupImage.src = message.img;
  popupMessage.textContent = message.text.replace("[Tên]", userName);
  popup.style.display = "block";
  overlay.classList.add("active");

  popup.dataset.currentMessage = popupMessage.textContent;
  currentMessageIndex = (currentMessageIndex + 1) % messages.length;
}

function closePopup() {
  popup.style.display = "none";
  overlay.classList.remove("active");

  if (popup.dataset.currentMessage) {
    centerText.innerHTML = popup.dataset.currentMessage;
  }
}

// ======================
// 6. Phát nhạc và chạy thư rơi
// ======================
document.body.addEventListener("click", function () {
  const player = document.getElementById("player");
  if (player.paused) player.play();
});

overlay.addEventListener("click", closePopup);
setInterval(() => createFallingLetter(), 1000);
