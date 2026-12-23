"use strict";

/* =================================
   1. BACKGROUND MUSIC
================================= */

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");
const openStory = document.getElementById("openStory");

// Memperbarui tampilan tombol musik
function updateMusicStatus(isPlaying) {
    if (!musicButton || !musicLabel) return;

    if (isPlaying) {
        musicButton.classList.add("playing");
        musicLabel.textContent = "MUSIC ON";
    } else {
        musicButton.classList.remove("playing");
        musicLabel.textContent = "MUSIC OFF";
    }
}

// Memutar musik
async function startMusic() {
    if (!music) return;

    try {
        await music.play();
        updateMusicStatus(true);
    } catch (error) {
        if (musicLabel) {
            musicLabel.textContent = "MUSIC ERROR";
        }

        console.error("Musik tidak dapat diputar:", error);
    }
}

// Musik mulai saat tombol OPEN MY STORY diklik
if (openStory) {
    openStory.addEventListener("click", () => {
        startMusic();
    });
}

// Tombol MUSIC ON / MUSIC OFF
if (musicButton && music) {
    musicButton.addEventListener("click", async () => {
        if (music.paused) {
            await startMusic();
        } else {
            music.pause();
            updateMusicStatus(false);
        }
    });
}

// Menjaga status tombol tetap sesuai kondisi musik
if (music) {
    music.addEventListener("play", () => {
        updateMusicStatus(true);
    });

    music.addEventListener("pause", () => {
        updateMusicStatus(false);
    });

    music.addEventListener("ended", () => {
        updateMusicStatus(false);
    });
}


/* =================================
   2. SCROLL REVEAL ANIMATION
================================= */

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    currentObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealItems.forEach(item => {
        observer.observe(item);
    });

} else {

    revealItems.forEach(item => {
        item.classList.add("visible");
    });

}