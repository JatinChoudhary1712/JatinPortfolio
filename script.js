const banners = [
  "gif/cyber punk.gif"
];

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