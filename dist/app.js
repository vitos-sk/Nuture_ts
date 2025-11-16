"use strict";
class SoundPlayer {
    currentAudio = null;
    currentSoundSrc = null;
    activeButton = null;
    appBody;
    constructor(bodyElementId) {
        const body = document.getElementById(bodyElementId);
        if (!body) {
            throw new Error(`Элемент с ID '${bodyElementId}' не найден.`);
        }
        this.appBody = body;
    }
    setVolume(volume) {
        if (this.currentAudio) {
            this.currentAudio.volume = volume;
        }
    }
    // Метод для воспроизведения или паузы звука
    playToggle(audioFile, imageFile, button) {
        const fullAudioPath = `assets/${audioFile}`;
        if (this.currentSoundSrc === fullAudioPath && this.currentAudio) {
            if (this.currentAudio.paused) {
                this.currentAudio.play();
                button.classList.add("active");
            }
            else {
                this.currentAudio.pause();
                button.classList.remove("active");
            }
            return;
        }
        if (this.currentAudio) {
            this.currentAudio.pause();
            this.currentAudio.currentTime = 0;
            if (this.activeButton) {
                this.activeButton.classList.remove("active");
            }
        }
        this.currentAudio = new Audio(fullAudioPath);
        this.currentAudio.loop = true;
        const currentVolume = parseFloat(document.getElementById("volume-slider")?.value ||
            "0.5");
        this.currentAudio.volume = currentVolume;
        this.currentAudio.play();
        this.currentSoundSrc = fullAudioPath;
        this.activeButton = button;
        button.classList.add("active");
        this.appBody.style.backgroundImage = `url('assets/${imageFile}')`;
    }
}
document.addEventListener("DOMContentLoaded", () => {
    const soundPlayer = new SoundPlayer("app-body");
    const volumeSlider = document.getElementById("volume-slider");
    const soundButtons = document.querySelectorAll(".buttons-container button");
    if (volumeSlider) {
        soundPlayer.setVolume(parseFloat(volumeSlider.value));
        volumeSlider.addEventListener("input", (event) => {
            const target = event.target;
            soundPlayer.setVolume(parseFloat(target.value));
        });
    }
    soundButtons.forEach((button) => {
        const btn = button;
        const sound = btn.dataset.sound ? btn.dataset.sound + ".mp3" : null;
        const image = btn.dataset.image;
        if (sound && image) {
            button.addEventListener("click", () => {
                soundPlayer.playToggle(sound, image, btn);
            });
        }
    });
    console.log("Nature Sounds App Started");
});
