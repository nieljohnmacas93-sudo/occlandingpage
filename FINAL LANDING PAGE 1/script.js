// ===== 1. LIGHTBOX (photo viewer) =====

// Kuhaa ang mga elements gikan sa HTML
let lightbox = document.getElementById("lightbox");
let lbMedia = document.getElementById("lbMedia");
let lbCap = document.getElementById("lbCap");
let tiles = document.querySelectorAll(".g-item");

// Function nga mo-open sa lightbox
function openLightbox(tile) {
  let photo = tile.getAttribute("data-src");
  let caption = tile.getAttribute("data-caption");

  // Himoa ang <img> ug butangi sa picture
  lbMedia.innerHTML = '<img src="' + photo + '" alt="' + caption + '">';
  lbCap.textContent = caption;

  // Ipakita ang lightbox
  lightbox.hidden = false;
}

// Function nga mo-close sa lightbox
function closeLightbox() {
  lightbox.hidden = true;
}

// Inig click sa matag tile, i-open ang lightbox
for (let i = 0; i < tiles.length; i++) {
  tiles[i].addEventListener("click", function () {
    openLightbox(this);
  });
}

// x function
function lbClose() {
  closeLightbox();
}

// Inig click sa itom nga background, i-close
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// Esc Funtion
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeLightbox();
  }
});

// Back to top function
function toTop() {
  window.scrollTo(0, 0);
}

// ===== 3. FOOTER YEAR =====

document.getElementById("year").textContent = new Date().getFullYear();
