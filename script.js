// Initialize Lucide icons
lucide.createIcons();

// Slide navigation
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const slideIndicator = document.getElementById("slideIndicator");
const currentSlideEl = document.getElementById("currentSlide");
const totalSlidesEl = document.getElementById("totalSlides");
const printBtn = document.getElementById("printBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const navContainer = document.querySelector(".nav-container");

let currentSlide = 0;
let navHideTimeout = null;
const NAV_HIDE_DELAY = 3000; // Hide navigation after 3 seconds of inactivity

// Set total slides
totalSlidesEl.textContent = totalSlides;

// Create indicator dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("div");
  dot.className = `dot ${i === 0 ? "active" : ""}`;
  dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
  dot.setAttribute("role", "button");
  dot.setAttribute("tabindex", "0");
  dot.addEventListener("click", () => goToSlide(i));
  dot.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      goToSlide(i);
    }
  });
  slideIndicator.appendChild(dot);
}

function updateSlide() {
  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === currentSlide);
  });

  // Update dots
  document.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });

  // Update counter
  currentSlideEl.textContent = currentSlide + 1;

  // Update button states
  prevBtn.disabled = currentSlide === 0;
  nextBtn.disabled = currentSlide === totalSlides - 1;

  // Re-init icons for the new slide
  lucide.createIcons();
}

function goToSlide(index) {
  if (index >= 0 && index < totalSlides) {
    currentSlide = index;
    updateSlide();
  }
}

function nextSlide() {
  if (currentSlide < totalSlides - 1) {
    currentSlide++;
    updateSlide();
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlide();
  }
}

// Event listeners
prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
    e.preventDefault();
    nextSlide();
  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
    e.preventDefault();
    prevSlide();
  } else if (e.key === "Home") {
    e.preventDefault();
    goToSlide(0);
  } else if (e.key === "End") {
    e.preventDefault();
    goToSlide(totalSlides - 1);
  }
});

// Print functionality
if (printBtn) {
  printBtn.addEventListener("click", () => {
    window.print();
  });
}

// Fullscreen functionality
fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch((err) => {
      console.log("Fullscreen not supported");
    });
  } else {
    document.exitFullscreen();
  }
});

// Touch/swipe support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true },
);

document.addEventListener(
  "touchend",
  (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  },
  { passive: true },
);

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartX - touchEndX;

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      nextSlide();
    } else {
      prevSlide();
    }
  }
}

// Navigation auto-hide functionality
function showNavigation() {
  navContainer.classList.remove("hidden");
  resetNavHideTimeout();
}

function hideNavigation() {
  navContainer.classList.add("hidden");
}

function resetNavHideTimeout() {
  // Clear existing timeout
  if (navHideTimeout) {
    clearTimeout(navHideTimeout);
  }
  
  // Show navigation immediately
  navContainer.classList.remove("hidden");
  
  // Set timeout to hide navigation after delay
  navHideTimeout = setTimeout(() => {
    hideNavigation();
  }, NAV_HIDE_DELAY);
}

// Show navigation on mouse movement
let mouseMoveTimeout = null;
document.addEventListener("mousemove", () => {
  showNavigation();
  
  // Debounce mouse move events
  if (mouseMoveTimeout) {
    clearTimeout(mouseMoveTimeout);
  }
  
  mouseMoveTimeout = setTimeout(() => {
    resetNavHideTimeout();
  }, 100);
});

// Show navigation when hovering over bottom area (where nav would be)
const bottomArea = document.createElement("div");
bottomArea.style.position = "fixed";
bottomArea.style.bottom = "0";
bottomArea.style.left = "0";
bottomArea.style.right = "0";
bottomArea.style.height = "120px";
bottomArea.style.zIndex = "999";
bottomArea.style.pointerEvents = "none";
document.body.appendChild(bottomArea);

// Create a hover zone that shows navigation
const hoverZone = document.createElement("div");
hoverZone.style.position = "fixed";
hoverZone.style.bottom = "0";
hoverZone.style.left = "0";
hoverZone.style.right = "0";
hoverZone.style.height = "150px";
hoverZone.style.zIndex = "998";
hoverZone.style.cursor = "default";
document.body.appendChild(hoverZone);

hoverZone.addEventListener("mouseenter", () => {
  showNavigation();
});

hoverZone.addEventListener("mouseleave", () => {
  resetNavHideTimeout();
});

// Keep navigation visible when interacting with it
navContainer.addEventListener("mouseenter", () => {
  showNavigation();
});

navContainer.addEventListener("mouseleave", () => {
  resetNavHideTimeout();
});

// Show navigation on keyboard interaction
document.addEventListener("keydown", () => {
  showNavigation();
});

// Show navigation on touch (mobile)
let touchTimeout = null;
document.addEventListener("touchstart", () => {
  showNavigation();
  if (touchTimeout) {
    clearTimeout(touchTimeout);
  }
  touchTimeout = setTimeout(() => {
    resetNavHideTimeout();
  }, NAV_HIDE_DELAY);
});

// Initialize first slide
updateSlide();

// Show navigation initially, then start auto-hide
setTimeout(() => {
  resetNavHideTimeout();
}, 2000); // Show for 2 seconds initially
