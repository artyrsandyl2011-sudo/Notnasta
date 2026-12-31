
const stage = document.getElementById("stage");
const input = document.getElementById("answer");
const alertBox = document.getElementById("alert");
const notice = document.getElementById("notice");

let finished = false;

function startAnimation(type) {

    if (finished) return;

    finished = true;

    alertBox.hidden = true;
    input.blur();

    if (type === "123") {
        stage.classList.add("photo-mode");
    }

    stage.classList.add("ending");

    setTimeout(() => {

        stage.classList.remove("ending");
        stage.classList.add("ended");

    }, 1050);
}

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        let code = input.value.trim();

        if (code === "111") {

            startAnimation("111");

        }
        else if (code === "123") {

            startAnimation("123");

        }
        else {

            alertBox.hidden = false;
            input.blur();

        }

    }

});

alertBox.addEventListener("click", function() {

    alertBox.hidden = true;
    input.focus();

});

window.addEventListener("load", function() {

    setTimeout(() => {
        notice.classList.add("show");
    }, 350);

    setTimeout(() => {
        notice.classList.remove("show");
    }, 2600);

});
