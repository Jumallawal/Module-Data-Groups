const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
];

const carouselImage = document.getElementById("carousel-img");
const backwardButton = document.getElementById("backward-btn");
const forwardButton = document.getElementById("forward-btn");
const autoForwardButton = document.getElementById("auto-forward");
const autoBackwardButton = document.getElementById("auto-backward");
const stopButton = document.getElementById("stop");

let currentIndex = 0;
let autoplayInterval = null;

function showImage() {
  carouselImage.setAttribute("src", images[currentIndex]);
  carouselImage.setAttribute(
    "alt",
    `Cute cat ${currentIndex + 1} of ${images.length}`
  );
}

function stopAutoplay() {
  if (autoplayInterval !== null) {
    window.clearInterval(autoplayInterval);
    autoplayInterval = null;
  }

  autoForwardButton.disabled = false;
  autoBackwardButton.disabled = false;
  stopButton.disabled = true;
}

function moveImage(direction) {
  stopAutoplay();
  currentIndex = (currentIndex + direction + images.length) % images.length;
  showImage();
}

function startAutoplay(direction) {
  stopAutoplay();
  autoForwardButton.disabled = true;
  autoBackwardButton.disabled = true;
  stopButton.disabled = false;

  autoplayInterval = window.setInterval(() => {
    currentIndex = (currentIndex + direction + images.length) % images.length;
    showImage();
  }, 2000);
}

backwardButton.addEventListener("click", () => moveImage(-1));
forwardButton.addEventListener("click", () => moveImage(1));
autoForwardButton.addEventListener("click", () => startAutoplay(1));
autoBackwardButton.addEventListener("click", () => startAutoplay(-1));
stopButton.addEventListener("click", stopAutoplay);

stopButton.disabled = true;
showImage();
