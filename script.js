// ================================================
//  CINEMATIC CAROUSEL — script.js
// ================================================

// ----- DOM Elements -----
const carouselEl   = document.getElementById('mainCarousel');
const progressFill = document.getElementById('progressFill');
const thumbItems   = document.querySelectorAll('.thumb-item');

// ----- Bootstrap Carousel Instance -----
const carousel = bootstrap.Carousel.getInstance(carouselEl)
               || new bootstrap.Carousel(carouselEl);

// ----- Config -----
const INTERVAL = 4500; // milliseconds (must match data-bs-interval in HTML)

// ----- Progress Bar Variables -----
let startTime = null;
let animFrame = null;

/**
 * Animate the progress bar from 0% to 100% over INTERVAL ms.
 * Uses requestAnimationFrame for smooth animation.
 */
function animateProgress(timestamp) {
  if (!startTime) startTime = timestamp;

  const elapsed = timestamp - startTime;
  const percent = Math.min((elapsed / INTERVAL) * 100, 100);

  progressFill.style.width = percent + '%';

  if (percent < 100) {
    animFrame = requestAnimationFrame(animateProgress);
  }
}

/**
 * Reset and restart the progress bar animation.
 */
function resetProgress() {
  cancelAnimationFrame(animFrame);
  startTime = null;
  progressFill.style.width = '0%';
  animFrame = requestAnimationFrame(animateProgress);
}

// ----- Thumbnail Click Handler -----
thumbItems.forEach(function (thumb) {
  thumb.addEventListener('click', function () {
    const slideIndex = parseInt(thumb.getAttribute('data-slide'));
    carousel.to(slideIndex);
  });
});

// ----- Update Active Thumbnail on Slide Change -----
carouselEl.addEventListener('slid.bs.carousel', function (e) {
  // Remove active class from all thumbnails
  thumbItems.forEach(function (t) {
    t.classList.remove('active');
  });

  // Add active class to current thumbnail
  if (thumbItems[e.to]) {
    thumbItems[e.to].classList.add('active');
  }

  // Restart progress bar
  resetProgress();
});

// ----- Keyboard Navigation -----
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') {
    carousel.prev();
  }
  if (e.key === 'ArrowRight') {
    carousel.next();
  }
});

// ----- Touch / Swipe Support -----
let touchStartX = 0;

carouselEl.addEventListener('touchstart', function (e) {
  touchStartX = e.touches[0].clientX;
}, { passive: true });

carouselEl.addEventListener('touchend', function (e) {
  const touchEndX = e.changedTouches[0].clientX;
  const diff = touchStartX - touchEndX;

  // Minimum swipe distance: 50px
  if (Math.abs(diff) > 50) {
    if (diff > 0) {
      carousel.next(); // swipe left = next
    } else {
      carousel.prev(); // swipe right = prev
    }
  }
}, { passive: true });

// ----- Start Progress Bar on Page Load -----
resetProgress();
