const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
    const bottom = window.innerHeight * 0.8;
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < bottom) {
            section.classList.add("show");
        } 
        else {
            section.classList.remove("show");
        }
    });
});