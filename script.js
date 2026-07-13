const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const close = document.getElementById("close");

const images = document.querySelectorAll(".gallery-box img");

images.forEach((img) => {
    img.addEventListener("click", () => {
        modal.style.display = "flex";
setTimeout(() => {
    modal.classList.add("show");
}, 10);
        modalImage.src = img.src;
    });
});

close.addEventListener("click", () => {
    modal.classList.remove("show");
setTimeout(() => {
    modal.style.display = "none";
}, 300);
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("show");
setTimeout(() => {
    modal.style.display = "none";
}, 300);
    }
});
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});
const sections = document.querySelectorAll(".skills, .about, .gallery, .contact");

function revealSections() {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
}

sections.forEach(section => {
    section.classList.add("hidden");
});

window.addEventListener("scroll", revealSections);

revealSections();
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
window.addEventListener("load", () => {

    setTimeout(() => {

        const loader = document.getElementById("loader");

        loader.style.opacity = "0";

        loader.style.transition = "opacity 0.5s ease";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 2000);

});
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("header nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});
const navLinks = document.querySelectorAll("header nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});
const form = document.querySelector(".contact form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("✅ پیام شما با موفقیت ثبت شد. ممنون از شما ❤️");

    form.reset();
});
const btn = document.querySelector(".btn");

btn.addEventListener("click", function () {
    alert("به بخش نمونه کارهای من خوش آمدید 🚀");
});
const colorBtn = document.getElementById("colorBtn");

const colors = [
    "#0f172a",
    "#1abc9c",
    "#3498db",
    "#9b59b6",
    "#e74c3c",
    "#f39c12",
    "#2ecc71",
    "#34495e"
];

let index = 0;

colorBtn.addEventListener("click", function () {

    document.body.style.background = colors[index];

    index++;

    if (index >= colors.length) {
        index = 0;
    }

});
const slider = document.getElementById("slider");

const sliderImages = [
    "project1.jpg",
    "project2.jpg",
    "project3.jpg"
];

let current = 0;

setInterval(function () {

    current++;

    if (current >= sliderImages.length) {
        current = 0;
    }

    slider.src = sliderImages[current];

}, 3000);