// Carousel

const slider = document.getElementById("featuredSlider");
const track = slider.querySelector(".slider-track");
const slides = slider.querySelectorAll(".slider-item");
const prevButton = slider.querySelector(".slider-prev");
const nextButton = slider.querySelector(".slider-next");
const pauseButton = slider.querySelector(".slider-pause");
const dotsContainer = slider.querySelector(".slider-dots");
const progressBar = slider.querySelector(".slider-progress");

const dots = [];

let current = 0;
let paused = false;

// rewind the countdown bar to the start
// code adapted from https://developer.mozilla.org/en-US/docs/Web/API/Element/getAnimations
// and https://developer.mozilla.org/en-US/docs/Web/API/Animation/currentTime
const restartProgress = () => {
	for (const animation of progressBar.getAnimations()) {
		animation.currentTime = 0;
	}
};

const goTo = (index) => {
	// wrap around at either end
	current = (index + slides.length) % slides.length;

	track.style.transform = "translateX(-" + current * 100 + "%)";

	// stop people tabbing into slides they can't see
	for (const slide of slides) {
		slide.inert = slide !== slides[current];
	}

	for (const dot of dots) {
		const active = dot === dots[current];
		dot.classList.toggle("active", active);
		dot.setAttribute("aria-current", active);
	}

	restartProgress();
};

const updatePauseButton = () => {
	slider.classList.toggle("is-paused", paused);
	pauseButton.textContent = paused ? "Play" : "Pause";
	pauseButton.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
};

// one dot per slide
for (const i of slides.keys()) {
	const dot = document.createElement("button");
	dot.type = "button";
	dot.className = "slider-dot";
	dot.setAttribute("aria-label", "Go to slide " + (i + 1));
	dot.addEventListener("click", () => goTo(i));

	dotsContainer.appendChild(dot);
	dots.push(dot);
}

// when the bar fills up, move on to the next slide
progressBar.addEventListener("animationend", () => goTo(current + 1));

prevButton.addEventListener("click", () => goTo(current - 1));
nextButton.addEventListener("click", () => goTo(current + 1));

pauseButton.addEventListener("click", () => {
	paused = !paused;
	updatePauseButton();

	// start straight away instead of waiting for the mouse to leave
	slider.classList.remove("is-held");
});

// arrow keys work once the slider (or a control inside it) has focus
slider.addEventListener("keydown", (event) => {
	if (event.key === "ArrowLeft") {
		goTo(current - 1);
	} else if (event.key === "ArrowRight") {
		goTo(current + 1);
	}
});

// hold the slide while someone is looking at it
slider.addEventListener("mouseenter", () => slider.classList.add("is-held"));
slider.addEventListener("mouseleave", () => slider.classList.remove("is-held"));
slider.addEventListener("focusin", () => slider.classList.add("is-held"));
slider.addEventListener("focusout", () => slider.classList.remove("is-held"));

// swipe on phones
let touchStartX = 0;

slider.addEventListener("touchstart", (event) => {
	touchStartX = event.touches[0].clientX;
}, { passive: true });

slider.addEventListener("touchend", (event) => {
	const distance = event.changedTouches[0].clientX - touchStartX;

	if (distance > 50) {
		goTo(current - 1);
	} else if (distance < -50) {
		goTo(current + 1);
	}
});

goTo(0);
updatePauseButton();
