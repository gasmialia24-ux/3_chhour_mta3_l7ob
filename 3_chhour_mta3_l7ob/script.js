let currentScene = 0;

const scenes = document.querySelectorAll(".scene");


function showScene(number) {

    scenes[currentScene].classList.remove("active");

    currentScene = number;

    scenes[currentScene].classList.add("active");
}


function nextScene() {

    if (currentScene < scenes.length - 1) {

        showScene(currentScene + 1);

    }

}


function previousScene() {

    if (currentScene > 0) {

        showScene(currentScene - 1);

    }

}


function restartFilm() {

    showScene(0);

}


/* =========================
   MESSAGE SECRET
========================= */

function revealSecret() {

    const message =
        document.getElementById("secret-message");

    message.classList.add("show");

}


/* =========================
   CLAVIER
========================= */

document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {

        nextScene();

    }

    if (event.key === "ArrowLeft") {

        previousScene();

    }

});
// =================================
// MOT DE PASSE
// =================================

function checkPassword() {

    const password = document.getElementById("password-input").value;

    const correctPassword = "29052026";

    if (password === correctPassword) {

        document.getElementById("password-screen").style.display = "none";

    } else {

        document.getElementById("password-error").style.display = "block";

        document.getElementById("password-input").value = "";
    }
}