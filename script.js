/* =================================
   BIRTHDAY DATE SETTINGS
================================= */

// IMPORTANT: Change this to her actual birthday.
// Format: YYYY-MM-DDTHH:MM:SS

const birthdayDate = new Date("2026-12-17T00:00:00");


/* =================================
   PAGE NAVIGATION
================================= */

let currentPage = 1;

const pages = document.querySelectorAll(".page");
const totalPages = pages.length;

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumber = document.getElementById("pageNumber");

const footer = document.getElementById("footer");
const navigation = document.getElementById("pageNavigation");


function goToPage(pageNumberValue) {

    if (pageNumberValue < 1 || pageNumberValue > totalPages) {
        return;
    }

    currentPage = pageNumberValue;

    pages.forEach(page => page.classList.remove("active"));

    document.getElementById("page" + currentPage).classList.add("active");

    updateNavigation();

    window.scrollTo({ top: 0, behavior: "smooth" });

}


function updateNavigation() {

    pageNumber.innerText = currentPage + " / " + totalPages;

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;

    // Footer only on final page
    footer.classList.toggle("show", currentPage === totalPages);

    navigation.style.display = "flex";

}


function nextPage() {
    if (currentPage < totalPages) goToPage(currentPage + 1);
}


function previousPage() {
    if (currentPage > 1) goToPage(currentPage - 1);
}


// Arrow keys (not while typing a wish)
document.addEventListener("keydown", function (e) {

    if (e.target.tagName === "TEXTAREA") return;

    if (e.key === "ArrowRight") nextPage();
    if (e.key === "ArrowLeft") previousPage();

});


/* =================================
   COUNTDOWN TIMER
================================= */

function updateCountdown() {

    const now = new Date();

    const difference = birthdayDate.getTime() - now.getTime();

    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");

    const caption = document.getElementById("countdownCaption");

    if (Number.isNaN(birthdayDate.getTime())) {
        caption.innerText = "Please set a valid birthday date ♡";
        return;
    }

    if (difference <= 0) {

        days.innerText = "00";
        hours.innerText = "00";
        minutes.innerText = "00";
        seconds.innerText = "00";

        caption.innerText = "The magical day has arrived! Happy Birthday! ♡";

        return;
    }

    const day = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hour = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minute = Math.floor((difference / (1000 * 60)) % 60);
    const second = Math.floor((difference / 1000) % 60);

    days.innerText = String(day).padStart(2, "0");
    hours.innerText = String(hour).padStart(2, "0");
    minutes.innerText = String(minute).padStart(2, "0");
    seconds.innerText = String(second).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =================================
   FLOATING BUTTERFLIES & HEARTS
================================= */

const magicContainer = document.getElementById("magic-container");

const magicSymbols = ["🦋", "💗", "♡", "✨", "🌸", "🦋", "💕", "✧"];


function createMagic() {

    const item = document.createElement("div");

    item.classList.add("magic-item");

    item.innerText = magicSymbols[Math.floor(Math.random() * magicSymbols.length)];

    item.style.left = Math.random() * 100 + "vw";

    item.style.fontSize = (15 + Math.random() * 23) + "px";

    const duration = 6 + Math.random() * 6;

    item.style.animationDuration = duration + "s";

    magicContainer.appendChild(item);

    setTimeout(() => item.remove(), duration * 1000);

}

setInterval(createMagic, 650);


/* =================================
   QUOTES CAROUSEL
================================= */

const quoteSlides = document.querySelectorAll(".quote-slide");
const quoteDots = document.getElementById("quoteDots");
const quotePrev = document.getElementById("quotePrev");
const quoteNext = document.getElementById("quoteNext");

let quoteIndex = 0;
let quoteTimer = null;


function showQuote(index) {

    quoteIndex = (index + quoteSlides.length) % quoteSlides.length;

    quoteSlides.forEach((slide, i) => {
        slide.classList.toggle("active", i === quoteIndex);
    });

    quoteDots.querySelectorAll("span").forEach((dot, i) => {
        dot.classList.toggle("on", i === quoteIndex);
    });

}


function restartQuoteTimer() {

    clearInterval(quoteTimer);

    quoteTimer = setInterval(() => showQuote(quoteIndex + 1), 6000);

}


quoteSlides.forEach((_, i) => {

    const dot = document.createElement("span");

    dot.addEventListener("click", () => {
        showQuote(i);
        restartQuoteTimer();
    });

    quoteDots.appendChild(dot);

});

quotePrev.addEventListener("click", () => {
    showQuote(quoteIndex - 1);
    restartQuoteTimer();
});

quoteNext.addEventListener("click", () => {
    showQuote(quoteIndex + 1);
    restartQuoteTimer();
});

showQuote(0);
restartQuoteTimer();


/* =================================
   ADD CUSTOM WISHES
================================= */

const wishInput = document.getElementById("wishInput");
const addWishBtn = document.getElementById("addWishBtn");
const customWishes = document.getElementById("customWishes");


addWishBtn.addEventListener("click", function () {

    const wishText = wishInput.value.trim();

    if (wishText === "") {
        alert("Please write a birthday wish first! 💗");
        return;
    }

    const card = document.createElement("div");
    card.classList.add("custom-wish-card");

    const heading = document.createElement("h3");
    heading.innerText = "A Special Wish ♡";

    const paragraph = document.createElement("p");

    // textContent keeps user input as plain text
    paragraph.textContent = wishText;

    card.appendChild(heading);
    card.appendChild(paragraph);

    customWishes.prepend(card);

    wishInput.value = "";

    createConfetti();

});


/* =================================
   FINAL SURPRISE
================================= */

const finalBtn = document.getElementById("finalBtn");
const finalMessage = document.getElementById("finalMessage");
const finalGift = document.getElementById("finalGift");


function toggleSurprise() {

    finalMessage.classList.toggle("show");

    if (finalMessage.classList.contains("show")) {

        finalBtn.innerText = "Your Magical Surprise Is Open! 💗";
        finalGift.innerText = "💝";

        createConfetti();

        setTimeout(() => {
            finalMessage.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 150);

    } else {

        finalBtn.innerText = "Reveal Your Final Surprise ♡";
        finalGift.innerText = "🎁";

    }

}

finalBtn.addEventListener("click", toggleSurprise);
finalGift.addEventListener("click", toggleSurprise);


/* =================================
   CONFETTI CELEBRATION
================================= */

function createConfetti() {

    const symbols = ["✨", "💕", "💗", "🌸", "🦋", "💕", "🎉", "✦"];

    for (let i = 0; i < 45; i++) {

        const piece = document.createElement("span");

        piece.classList.add("confetti");

        piece.innerText = symbols[Math.floor(Math.random() * symbols.length)];

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.fontSize = (14 + Math.random() * 18) + "px";

        piece.style.animationDelay = (Math.random() * 0.8) + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 4500);

    }

}


/* =================================
   INITIALIZE
================================= */

updateNavigation();

console.log("Birthday Fairytale Website Loaded Successfully! 🦋");