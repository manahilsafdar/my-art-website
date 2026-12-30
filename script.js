
document.addEventListener("DOMContentLoaded", function () {

  // MOBILE MENU
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
      const opened = navLinks.classList.contains("open");
      menuToggle.textContent = opened ? "×" : "☰";
      menuToggle.setAttribute("aria-expanded", opened);
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // GALLERY FILTER
  const filterButtons = document.querySelectorAll(".filter-btn");
  const artCards = document.querySelectorAll(".art-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.dataset.filter;

      filterButtons.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

      artCards.forEach(function (card) {
        card.style.display =
          filter === "all" || card.dataset.category === filter
            ? ""
            : "none";
      });
    });
  });

  // LIGHTBOX
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeButton = document.getElementById("lightboxClose");

  function closeLightbox() {
    lightbox.classList.remove("show");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".gallery-image").forEach(function (img) {
    img.addEventListener("click", function () {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
      lightbox.classList.add("show");
      document.body.style.overflow = "hidden";
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

});
