
const video = document.getElementById("heroVideo");
const videoControl = document.getElementById("videoControl");

// Pause / Play background video

videoControl.addEventListener("click", function () {

    if (video.paused) {

        video.play();
        videoControl.textContent = "Pause video";

    } else {

        video.pause();
        videoControl.textContent = "Play video";

    }

});

// Hide video control if video is unavailable

video.addEventListener("error", function () {
    videoControl.style.display = "none";
});
