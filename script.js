document.addEventListener("DOMContentLoaded", function () {

    console.log("Lavanya V Resume Website Loaded Successfully!");

});
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    localStorage.setItem("theme", isDark ? "dark" : "light");
}

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
});
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});
window.addEventListener("scroll", function() {

    const button = document.getElementById("topButton");

    if (button) {
        button.style.display =
            window.scrollY > 300 ? "block" : "none";
    }

});

function goToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}