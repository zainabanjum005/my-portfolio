// dark and light mode
const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        darkModeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

});
// joke api
const fetchBtn = document.getElementById("fetchBtn");
const apiData = document.getElementById("apiData");

fetchBtn.addEventListener("click", function () {

    apiData.textContent = "Loading...";

    fetch("https://official-joke-api.appspot.com/random_joke")

        .then(function (response) {
            return response.json();
        })

        .then(function (data) {

            apiData.textContent =
                data.setup + " " + data.punchline;

        })

        .catch(function () {

            apiData.textContent =
                "Sorry! Something went wrong. Please try again.";

        });

});