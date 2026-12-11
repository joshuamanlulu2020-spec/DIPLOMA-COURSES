
const video = document.getElementById("bgVideo");
const soundBtn = document.getElementById("soundBtn");


// START VIDEO MUTED
video.muted = true;

video.play().catch(error => {
    console.log("Video playback needs interaction.");
});


// SOUND ON AND OFF
soundBtn.addEventListener("click", async function() {

    if (video.muted) {

        video.muted = false;

        try {

            await video.play();

            soundBtn.innerHTML = "🔊 SOUND ON";

        } catch (error) {

            video.muted = true;

            soundBtn.innerHTML = "🔇 SOUND OFF";

        }

    } else {

        video.muted = true;

        soundBtn.innerHTML = "🔇 SOUND OFF";

    }

});
