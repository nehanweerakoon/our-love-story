
// =================================
// PHOTO GALLERY - 30 PHOTOS
// =================================

const gallery = document.getElementById("gallery");

for (let i = 1; i <= 30; i++) {

    const img = document.createElement("img");

    img.src = `images/photo${i}.jpg`;
    img.alt = `Our Memory ${i}`;
    img.loading = "lazy";

    img.onerror = function () {
        this.onerror = null;
        this.src =
            `https://placehold.co/500x600/392743/f9c9e2?text=Photo+${i}`;
    };

    img.onclick = function () {
        openPhoto(this.src);
    };

    gallery.appendChild(img);
}


// =================================
// PHOTO LIGHTBOX
// =================================

function openPhoto(src) {

    document.getElementById("largePhoto").src = src;

    document.getElementById("lightbox").style.display = "flex";

}

function closePhoto() {

    document.getElementById("lightbox").style.display = "none";

}

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closePhoto();
    }

});


// =================================
// REASONS WHY YOU ARE SPECIAL
// =================================

const reasons = [

    "Your smile makes my day brighter. ❤️",
    "You make ordinary moments special.",
    "You are my favourite person.",
    "Your happiness matters to me.",
    "You make my world more beautiful.",
    "I love the way you care.",
    "You make me feel appreciated.",
    "Every memory with you is precious.",
    "You are a beautiful part of my life.",
    "I love talking with you.",
    "You make me smile without trying.",
    "You are my favourite chapter.",
    "You make life more meaningful.",
    "I am thankful for you.",
    "You are simply special to me.",
    "I love your little habits.",
    "You make my days unforgettable.",
    "You are my favourite notification.",
    "I love creating memories with you.",
    "I hope we grow together forever."

];

let reasonIndex = 0;

function nextReason() {

    reasonIndex++;

    if (reasonIndex >= reasons.length) {
        reasonIndex = 0;
    }

    document.getElementById("reason").textContent =
        reasons[reasonIndex];

}


// =================================
// NEW YEAR COUNTDOWN
// =================================

function updateCountdown() {

    const newYear =
        new Date("January 1, 2027 00:00:00").getTime();

    const now = new Date().getTime();

    const distance = newYear - now;

    if (distance <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.querySelector(
            ".countdown-section .section-heading h2"
        ).textContent = "Happy New Year 2027! 🎆";

        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateCountdown();

setInterval(updateCountdown, 1000);


// =================================
// BACKGROUND MUSIC
// =================================

const music = document.getElementById("music");

const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", function () {

    if (music.paused) {

        music.play().then(() => {

            musicBtn.textContent = "♫ Pause Music";

        }).catch(() => {

            musicBtn.textContent = "Music unavailable";

        });

    } else {

        music.pause();

        musicBtn.textContent = "♫ Play Our Song";

    }

});


// =================================
// FLOATING HEARTS ANIMATION
// =================================

const heartsContainer =
    document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.innerHTML =
        Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (12 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);

}

setInterval(createHeart, 700);
