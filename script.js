document.getElementById("learnMore").onclick = () => {
    document.getElementById("features").scrollIntoView({behavior: "smooth"});
};

window.addEventListener("scroll", () => {
    const features = document.querySelector(".features");
    const rect = features.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        features.classList.add("show");
    }
});
