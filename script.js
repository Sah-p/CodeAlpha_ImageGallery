const images = [
    "https://picsum.photos/800?1",
    "https://picsum.photos/800?2",
    "https://picsum.photos/800?3",
    "https://picsum.photos/800?4",
    "https://picsum.photos/800?5",
    "https://picsum.photos/800?6"
];

let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = images[index];
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction) {
    currentIndex += direction;

    if(currentIndex < 0)
        currentIndex = images.length - 1;

    if(currentIndex >= images.length)
        currentIndex = 0;

    document.getElementById("lightbox-img").src = images[currentIndex];
}