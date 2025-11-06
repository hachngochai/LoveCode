// Sửa ảnh và lời nhắn ở đây
const messages = [
    {
        img: "./assets/a1.jpg", //Thay ảnh
        text: "Ngày kỉ niệm của anh với bé là ngày nhiu?", //Thay lời nhắn
        answer: "3-9-2025",
        answer: "3/9/2025",
        answer: "3/9",
        answer: "3-9",
        wrongText: "Chưa đúng òi bé yêu, thử lại nhé!" //Lời nhắn khi trả lời sai
    },
    {
        img: "./assets/a2.jpg",
        text: "Sinh nhật anh là ngày nhiu?",
        answer: "17-11",
        answer: "17/11",
        wrongText: "Thử lại nhé bé iuuuu!" //Lời nhắn khi trả lời sai
    },
    {
        img: "./assets/a3.jpg",
        text: "Món ăn a thích nhất là gì?",
        answer: "Bánh cuốn",
        wrongText: "Sai òi, phải là món bánh cuốn <3!" //Lời nhắn khi trả lời sai
    },
    {
        img: "./assets/a4.jpg",
        text: "Lần đầu hai ta gặp nhau ở đâu?",
        answer: "Fes Hobi",
        answer: "Festival Hobi",
        wrongText: "Tại Fes Hobi á bé iuuuu" //Lời nhắn khi trả lời sai
    },
    {
        img: "./assets/a5.jpg",
        text: "Ngày anh đi là ngày mấy?",
        answer: "1/7",
        answer: "1-7",
        wrongText: "Ngày 1/7 á <3" //Lời nhắn khi trả lời sai
    },
    {
        img: "./assets/a6.jpg",
        text: "Anh thích gì nhất?",
        answer: "Bé iu",
        answer: "Công chúa",
        answer: "Em",
        wrongText: "Anh thích bé nhất á moa <3" //Lời nhắn khi trả lời sai
    },
    {
        img: "./assets/a7.jpg",
        text: "Nước uống bé dụ anh uống lần đầu là gì?",
        answer: "Redbull mix chill",
        wrongText: "Redbull mix chill á!" //Lời nhắn khi trả lời sai
    },
    {
        img: "./assets/a8.jpg",
        text: "Tại sao bé thích anh?",
        answer: "Dễ thương",
        wrongText: "Bé iu là tất cả của anh á!" //Lời nhắn khi trả lời sai
    },
    {
        img: "./assets/a9.jpg",
        text: "Bé làm người yêu anh thấy zui hong?",
        answer: "Có á",
        answer: "Có",
        wrongText: "Anh thì không những vui còn hạnh phúc nữa á" //Lời nhắn khi trả lời sai
    },
    {
        img: "./assets/a10.jpg",
        text: "Chuẩn bị coi quà anh tặng bé nha!",
        answer: "Đồng ý",
        wrongText: "Món quà siêu to khủng lồ" //Lời nhắn khi trả lời sai
    }
];



let currentMessageIndex = 0;
let hasFirstLetterFallen = false;

const popup = document.getElementById("popup");
const overlay = document.getElementById("overlay");
const popupImage = document.getElementById("popupImage");
const popupMessage = document.getElementById("popupMessage");
const centerText = document.getElementById("centerText");
//Thay những ảnh rơi từ trên xuống ở đây
const letterImages = [
    "./assets/letters.png",
    "./assets/q3.png",
    "./assets/h1.png",
    "./assets/h3.png",
    "./assets/t2.png",
    "./assets/t5.png",
];

function createHeartExplosion(x, y) {
    //Thay icon khi ấn thư, hoa, quà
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

        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}

function createFallingLetter() {
    const letter = document.createElement("img");
    const randomImage = letterImages[Math.floor(Math.random() * letterImages.length)];
    letter.src = randomImage;
    letter.classList.add("falling-letter");
    letter.style.left = Math.random() * (window.innerWidth - 50) + "px";
    letter.addEventListener("click", (e) => {
        createHeartExplosion(e.clientX, e.clientY);
        letter.classList.add('letter-clicked');
        setTimeout(() => {
            showPopup();
        }, 300);
    });

    document.body.appendChild(letter);

    setTimeout(() => {
        letter.remove();
    }, 8000);
}

function showPopup() {
    const message = messages[currentMessageIndex];
    popupImage.src = message.img;
    popupMessage.textContent = message.text;
    popup.style.display = "block";
    overlay.classList.add("active");

    popup.dataset.currentMessage = message.text;

    currentMessageIndex = (currentMessageIndex + 1) % messages.length;

    const answerBtn = document.createElement("button");
    answerBtn.textContent = "Trả lời";
    answerBtn.style.marginTop = "10px";
    answerBtn.style.padding = "8px 15px";
    answerBtn.style.borderRadius = "10px";
    answerBtn.style.border = "none";
    answerBtn.style.backgroundColor = "#ff80ab";
    answerBtn.style.color = "white";
    answerBtn.style.fontWeight = "bold";
    answerBtn.style.cursor = "pointer";


    answerBtn.addEventListener("click", () => {
        const userAnswer = prompt("Mời công chúa trả lời:");
        if (userAnswer && userAnswer.trim().toLowerCase() === message.answer.toLowerCase()) {
            // đúng → bắn confetti 🎉
            launchConfetti();
            alert("🎉 Bé iu giỏi cá!");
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

    // if (popup.dataset.currentMessage) {
    //     centerText.innerHTML = popup.dataset.currentMessage;
    // }
}

document.body.addEventListener("click", function () {
    const player = document.getElementById("player");
    if (player.paused) {
        player.play();
    }
});

// overlay.addEventListener("click", closePopup);
// setInterval(() => {
//     createFallingLetter();
// }, 1000);

overlay.addEventListener("click", closePopup);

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

setInterval(() => createFallingLetter(), 1000);

// Hiệu ứng confetti
function launchConfetti() {
    const duration = 2 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        const confetti = document.createElement("div");
        confetti.textContent = "🎊";
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-10px";
        confetti.style.fontSize = Math.random() * 20 + 20 + "px";
        confetti.style.animation = "fall 2s linear";
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 2000);

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}