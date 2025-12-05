const sounds = {
    dog: new Audio("./sounds/dog.mp3"),
    clap: new Audio("./sounds/clap.mp3"),
    pop: new Audio("./sounds/pop.mp3"),
    laugh: new Audio("./sounds/laugh.mp3")
}; //making an object of the sounds

//play sound
const buttons= document.querySelectorAll("button[data-sound]")
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const soundName = btn.dataset.sound;
        const audio = sounds[soundName];

        audio.play();
    });
});

//Volume control
const volumeSlider = document.getElementById("volume");
volumeSlider.addEventListener("input", () => {
    const vol = volumeSlider.value;
    for (let s in sounds) {
        // console.log(s)
        sounds[s].volume = vol;
    }
});

//mute button
document.getElementById("muteBtn").addEventListener("click", () => {
    const isMuted = volumeSlider.value == 0; //if volumeSlider value is 0 then stores true
    volumeSlider.value = isMuted ? 1 : 0; //isMuted true then turn to max volume else no volume

    for (let s in sounds) {
        sounds[s].volume = volumeSlider.value;
    }
});
