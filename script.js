document.addEventListener("DOMContentLoaded", function () {

const images = document.querySelectorAll(".popup-img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector("#lightbox .close");
const nextBtn = document.querySelector("#lightbox .next");
const prevBtn = document.querySelector("#lightbox .prev");

let currentIndex = 0;

/* IMAGE CLICK */
images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        openLightbox();
    });
});

/* OPEN */
function openLightbox() {
    lightbox.style.display = "flex";
    lightboxImg.src = images[currentIndex].src;
}

/* CLOSE */
function closeLightbox() {
    lightbox.style.display = "none";
}

/* NEXT */
function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex].src;
}

/* PREV */
function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
}

/* EVENTS */
closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);

/* OUTSIDE CLICK */
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
});

});
