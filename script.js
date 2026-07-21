const banners = ["gif/japan.gif"];

const banner = document.getElementById("bannerImage");

// Preload images
banners.forEach((src) => {
  const img = new Image();
  img.src = src;
});

let lastIndex = localStorage.getItem("lastBanner");

let randomIndex;

do {
  randomIndex = Math.floor(Math.random() * banners.length);
} while (banners.length > 1 && randomIndex == lastIndex);

// Change banner
banner.src = banners[randomIndex];

// Save last banner
localStorage.setItem("lastBanner", randomIndex);

// Scroll reveal animations
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealEls.forEach((el) => revealObserver.observe(el));
