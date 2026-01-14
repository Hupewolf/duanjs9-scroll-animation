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

const snowContainer = document.getElementById("snow-container");

function createSnowflake() {
    const snowflake = document.createElement("div");
    snowflake.className = "snowflake";
    snowflake.style.backgroundImage = "url('img/mi.jpg')";
    snowflake.style.backgroundSize = "cover";
    snowflake.style.backgroundRepeat = "no-repeat";

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = Math.random() * 10 + 10 + "px";
    snowflake.style.animationDuration = Math.random() * 5 + 5 + "s";
    snowflake.style.opacity = Math.random();

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 10000);
}

setInterval(createSnowflake, 200);