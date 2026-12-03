let profile = document.querySelector(".profile");
let phone = document.querySelector(".phone");
profile.addEventListener("click", function() {
    profile.classList.remove("play");
    void profile.offsetWidth;
    profile.classList.add("play");
})
phone.addEventListener("click", function() {
    window.open("https://wa.me/6281230533860");
})