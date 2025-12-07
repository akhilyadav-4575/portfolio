const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links li a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
}));

// SMOOTH SCROLL SCRIPT
document.querySelectorAll("[data-scroll]").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        if (!target) return;

        const topOffset = document.querySelector(".navbar").offsetHeight; 
        const elementPos = target.getBoundingClientRect().top;
        const offsetPos = elementPos - topOffset + window.scrollY;

        window.scrollTo({
            top: offsetPos,
            behavior: "smooth"
        });
    });
});
