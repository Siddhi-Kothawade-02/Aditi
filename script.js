
/* ==================================
   STEP 3: MAGICAL SURPRISE
================================== */


// GET HTML ELEMENTS

const surpriseButton =
    document.getElementById("openSurprise");

const welcomeSection =
    document.querySelector(".welcome-section");

const surprisePage =
    document.getElementById("surprisePage");

const envelope =
    document.getElementById("envelope");

const letterMessage =
    document.getElementById("letterMessage");

const continueStory =
    document.getElementById("continueStory");

const storyPreview =
    document.getElementById("storyPreview");


// ==================================
// 1. OPEN THE SURPRISE PAGE
// ==================================

surpriseButton.addEventListener("click", function () {

    welcomeSection.classList.add("page-exit");

    setTimeout(function () {

        welcomeSection.style.display = "none";

        surprisePage.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 700);

});


// ==================================
// 2. OPEN THE ENVELOPE
// ==================================

envelope.addEventListener("click", function () {

    if (envelope.classList.contains("open")) {
        return;
    }

    envelope.classList.add("open");

    setTimeout(function () {

        letterMessage.classList.add("show");

        letterMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 700);

});


// ==================================
// 3. CONTINUE TO FRIENDSHIP STORY
// ==================================

continueStory.addEventListener("click", function () {

    storyPreview.classList.add("show");

    storyPreview.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

/* ==========================================
   STEP 4: OPEN OUR FRIENDSHIP SCRAPBOOK
========================================== */

const startMemories =
    document.getElementById("startMemories");

const memoryJourney =
    document.getElementById("memoryJourney");

const storyIntroduction =
    document.getElementById("storyPreview");


startMemories.addEventListener("click", function () {

    // Hide the story introduction

    storyIntroduction.style.display = "none";

    // Show our friendship scrapbook

    memoryJourney.classList.add("show");

    // Scroll to the beginning of our memories

    memoryJourney.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

/* ==========================================
   STEP 6: INTERACTIVE MEMORY HEARTS
========================================== */

const memoryData = [
    {
        title: "The Girl Who Understands Me 💗",
        text: "You understand my feelings just by hearing my voice. You notice the sadness behind my happy face, even when I try to hide it. That's something I'll always treasure."
    },
    {
        title: "No Daily Calls Needed 💕",
        text: "Sometimes we talk only three or four times a month, but every conversation feels like we spoke just yesterday. Nothing feels different."
    },
    {
        title: "Our Endless Gossip 🌷",
        text: "Different cities, different routines, but whenever we talk, our gossip and emotions are exactly the same. Some things will never change!"
    },
    {
        title: "Distance Is Just Distance 🦋",
        text: "From different junior colleges to Navsari and now Mumbai, our friendship has never depended on being in the same place."
    },
    {
        title: "Always My Aditi 💌",
        text: "No matter how busy life gets, you'll always be that girl from Class 9 who became such a beautiful part of my life."
    }
];

const memoryButtons =
    document.querySelectorAll(".memory-heart");

const heartMessage =
    document.getElementById("heartMessage");

const heartTitle =
    document.getElementById("heartTitle");

const heartText =
    document.getElementById("heartText");

memoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const index =
            Number(button.dataset.memory);

        const memory = memoryData[index];

        heartTitle.textContent = memory.title;
        heartText.textContent = memory.text;

        heartMessage.classList.add("show");

        memoryButtons.forEach(function(item) {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        heartMessage.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

});

// STEP 7: BIRTHDAY CANDLE SURPRISE

const blowButton = document.getElementById("blowCandles");
const candles = document.querySelectorAll(".candle");
const birthdayWish = document.getElementById("birthdayWish");

blowButton.addEventListener("click", function () {

    // Hide the candles
    candles.forEach(function(candle) {
        candle.style.visibility = "hidden";
    });

    // Show the birthday wish
    birthdayWish.classList.add("show");

    // Change button text
    blowButton.textContent = "Wish Made! 💗";

    // Disable button after clicking
    blowButton.disabled = true;

});

// STEP 10: FINAL SURPRISE BUTTON

const finalSurpriseButton = document.getElementById("finalSurpriseButton");
const finalSurpriseMessage = document.getElementById("finalSurpriseMessage");

finalSurpriseButton.addEventListener("click", function () {

    // Reveal the final birthday message
    finalSurpriseMessage.classList.add("show");

    // Change button text
    finalSurpriseButton.textContent = "Surprise Opened! 💖";

    // Disable button
    finalSurpriseButton.disabled = true;

    // Scroll to the message
    finalSurpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

/* BACKGROUND MUSIC PLAYER */

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;

musicToggle.addEventListener("click", function () {

    if (musicPlaying) {

        backgroundMusic.pause();
        musicToggle.textContent = "🎵 Play Music";
        musicPlaying = false;

    } else {

        backgroundMusic.play()
            .then(function () {
                musicToggle.textContent = "🔊 Music On";
                musicPlaying = true;
            })
            .catch(function () {
                alert("Please check your music file and try again!");
            });

    }

});

/* STEP 13: FLOATING HEARTS ANIMATION */

const floatingHearts = document.getElementById("floatingHearts");

const heartSymbols = ["💗", "💕", "💖", "💜", "🌷", "🦋"];

function createFloatingHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    // Choose a random heart
    heart.textContent = heartSymbols[
        Math.floor(Math.random() * heartSymbols.length)
    ];

    // Random position and size
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    // Random animation duration
    const duration = 5 + Math.random() * 5;
    heart.style.animationDuration = duration + "s";

    // Add heart to the screen
    floatingHearts.appendChild(heart);

    // Remove heart after animation
    setTimeout(function () {
        heart.remove();
    }, duration * 1000);

}

// Create a new heart every 700 milliseconds
setInterval(createFloatingHeart, 700);
const backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// Aditi's Birthday Countdown

const countdownText = document.getElementById("countdownText");

function updateBirthdayCountdown() {
    const now = new Date();
    let birthday = new Date(now.getFullYear(), 11, 21);

    if (now > new Date(now.getFullYear(), 11, 21, 23, 59, 59)) {
        birthday = new Date(now.getFullYear() + 1, 11, 21);
    }

    const today = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );

    const target = new Date(
        birthday.getFullYear(),
        birthday.getMonth(),
        birthday.getDate()
    );

    const daysLeft = Math.round(
        (target - today) / (1000 * 60 * 60 * 24)
    );

    if (daysLeft === 0) {
        countdownText.textContent = "It's Aditi's Birthday! Happy Birthday! 🎂";
    } else {
        countdownText.textContent =
            daysLeft + " days to go until Aditi's birthday! 💗";
    }
}

updateBirthdayCountdown();