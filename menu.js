//Main Page Button Data
const playButton = document.getElementById("playButton");
const howToPlayButton = document.getElementById("howToPlayButton");
const settingsButton = document.getElementById("settingsButton");


playButton.addEventListener("click", () => {
    window.location.href = "game.html";
});

howToPlayButton.addEventListener("click", () => {
    alert("Coming Soon!");
});

settingsButton.addEventListener("click", () => {
    alert("Coming Soon!");
});