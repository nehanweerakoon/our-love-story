
// Gallery - 30 photos
const galleryGrid = document.getElementById("galleryGrid");

for (let i = 1; i <= 30; i++) {
    const item = document.createElement("div");
    item.className = "gallery-item";

    const img = document.createElement("img");
    img.src = `images/photo${i}.jpg`;
    img.alt = `Our memory ${i}`;
    img.loading = "lazy";

    img.onerror = function () {
        item.style.display = "none";
    };

    item.appendChild(img);
    galleryGrid.appendChild(item);

    item.addEventListener("click", function () {
        document.getElementById("lightboxImage").src = img.src;
        document.getElementById("lightbox").classList.add("active");
    });
}

// Close gallery lightbox
document.getElementById("closeLightbox").addEventListener("click", function () {
    document.getElementById("lightbox").classList.remove("active");
});

document.getElementById("lightbox").addEventListener("click", function (event) {
    if (event.target.id === "lightbox") {
        this.classList.remove("active");
    }
});

// 20 reasons
const reasons = [
    "Your beautiful smile 😊",
    "The way you make me happy 💗",
    "Your lovely personality 🌸",
    "Your kindness ❤️",
    "Your cute little habits 🥰",
    "The memories we share 📸",
    "Your beautiful heart 💖",
    "The way you understand me ✨",
    "Your laughter 😄",
    "The happiness you bring 🌷",
    "Your lovely voice 🎶",
    "The way you make ordinary days special 💕",
    "Your honesty 🤍",
    "Your little surprises 🎁",
    "The moments we spend together 🌙",
    "Your caring nature 🫶",
    "Your unique personality 💜",
    "The dreams we share 🌈",
    "The story we are writing 📖",
    "Simply because you're you ❤️"
];

const reasonsGrid = document.getElementById("reasonsGrid");

reasons.forEach((reason, index) => {
    const card = document.createElement("div");
    card.className = "reason-card";
    card.innerHTML = `<span>💗</span><p>${index + 1}. ${reason}</p>`;
    reasonsGrid.appendChild(card);
});

// Countdown to 2027
function updateCountdown() {
    const newYear = new Date("January 1, 2027 00:00:00").getTime();
    const now = new Date().getTime();
    const distance = newYear - now;

    if (distance <= 0) {
        document.getElementById("countdown").innerHTML =
            "<h3>Happy New Year 2027 ❤️</h3>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Floating hearts
const heartsContainer = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = ["♡", "♥", "💗", "✨"][Math.floor(Math.random() * 4)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (14 + Math.random() * 22) + "px";
    heart.style.animationDuration = (6 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 12000);
}

setInterval(createHeart, 700);

// Background music
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async function () {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "♫ Pause Music";
        } catch (error) {
            musicBtn.textContent = "Music unavailable";
            console.error("Music could not play:", error);
        }
    } else {
        music.pause();
        musicBtn.textContent = "♫ Play Music";
    }
});
