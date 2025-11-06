"use strict";

// Sửa ảnh và lời nhắn ở đây
var messages = [{
  img: "./assets/a1.jpg",
  //Thay ảnh
  text: "Câu hỏi 1?" //Thay lời nhắn

}, {
  img: "./assets/a2.jpg",
  text: "Câu hỏi 2?"
}, {
  img: "./assets/a3.jpg",
  text: "Câu hỏi 3?"
}, {
  img: "./assets/a4.jpg",
  text: "Câu hỏi 4?"
}, {
  img: "./assets/a5.jpg",
  text: "Câu hỏi 5?"
}, {
  img: "./assets/a6.jpg",
  text: "Câu hỏi 6?"
}, {
  img: "./assets/a7.jpg",
  text: "Câu hỏi 7?"
}, {
  img: "./assets/a8.jpg",
  text: "Câu hỏi 8?"
}, {
  img: "./assets/a9.jpg",
  text: "Câu hỏi 9?"
}, {
  img: "./assets/a10.jpg",
  text: "Câu hỏi 10?"
}];
var currentMessageIndex = 0;
var hasFirstLetterFallen = false;
var popup = document.getElementById("popup");
var overlay = document.getElementById("overlay");
var popupImage = document.getElementById("popupImage");
var popupMessage = document.getElementById("popupMessage");
var centerText = document.getElementById("centerText"); //Thay những ảnh rơi từ trên xuống ở đây

var letterImages = ["./assets/letters.png", "./assets/q3.png", "./assets/h1.png", "./assets/h3.png", "./assets/t2.png", "./assets/t5.png"];

function createHeartExplosion(x, y) {
  //Thay icon khi ấn thư, hoa, quà
  var hearts = ['💗'];
  var numHearts = 12;

  var _loop = function _loop(i) {
    var heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    var angle = Math.PI * 2 / numHearts * i;
    var distance = Math.random() * 80 + 40;
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
    heart.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
    heart.style.fontSize = Math.random() * 10 + 20 + 'px';
    document.body.appendChild(heart);
    setTimeout(function () {
      heart.remove();
    }, 2000);
  };

  for (var i = 0; i < numHearts; i++) {
    _loop(i);
  }
}

function createFallingLetter() {
  var letter = document.createElement("img");
  var randomImage = letterImages[Math.floor(Math.random() * letterImages.length)];
  letter.src = randomImage;
  letter.classList.add("falling-letter");
  letter.style.left = Math.random() * (window.innerWidth - 50) + "px";
  letter.addEventListener("click", function (e) {
    createHeartExplosion(e.clientX, e.clientY);
    letter.classList.add('letter-clicked');
    setTimeout(function () {
      showPopup();
    }, 300);
  });
  document.body.appendChild(letter);
  setTimeout(function () {
    letter.remove();
  }, 8000);
}

function showPopup() {
  var message = messages[currentMessageIndex];
  popupImage.src = message.img;
  popupMessage.textContent = message.text;
  popup.style.display = "block";
  overlay.classList.add("active");
  popup.dataset.currentMessage = message.text;
  currentMessageIndex = (currentMessageIndex + 1) % messages.length;
  var answerBtn = document.createElement("button");
  answerBtn.textContent = "Trả lời";
  answerBtn.style.marginTop = "10px";
  answerBtn.style.padding = "8px 15px";
  answerBtn.style.borderRadius = "10px";
  answerBtn.style.border = "none";
  answerBtn.style.backgroundColor = "#ff80ab";
  answerBtn.style.color = "white";
  answerBtn.style.fontWeight = "bold";
  answerBtn.style.cursor = "pointer";
  answerBtn.addEventListener("click", function () {
    var userAnswer = prompt("Nhập câu trả lời của bạn:");

    if (userAnswer && userAnswer.trim().toLowerCase() === message.answer.toLowerCase()) {
      // đúng → bắn confetti 🎉
      launchConfetti();
      alert("🎉 Chính xác! Bạn thật tuyệt!");
    } else {
      alert(message.wrongText);
    }
  });
  popupMessage.appendChild(document.createElement("br"));
  popupMessage.appendChild(answerBtn);
  popup.style.display = "block";
  overlay.classList.add("active");
  popup.dataset.currentMessage = message.text;
  currentMessageIndex = (currentMessageIndex + 1) % messages.length;
}

function closePopup() {
  popup.style.display = "none";
  overlay.classList.remove("active");

  if (popup.dataset.currentMessage) {
    centerText.innerHTML = popup.dataset.currentMessage;
  }
}

document.body.addEventListener("click", function () {
  var player = document.getElementById("player");

  if (player.paused) {
    player.play();
  }
});
overlay.addEventListener("click", closePopup);
setInterval(function () {
  createFallingLetter();
}, 1000);
document.getElementById("startButton").addEventListener("click", function () {
  window.location.href = "intro.html";
});
//# sourceMappingURL=main.dev.js.map
