```javascript
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

        menuToggle.textContent = "☰";
      });
    });
  }

  // ARTWORK CATEGORY FILTER
  const filterButtons = document.querySelectorAll(".filter-btn");
  const artworkCards = document.querySelectorAll(".artwork-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;

      filterButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      artworkCards.forEach(card => {
        card.hidden = !(
          category === "all" ||
          card.dataset.category === category
        );
      });
    });
  });

  // ARTWORK LIGHTBOX
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  if (
    lightbox &&
    lightboxImage &&
    lightboxTitle &&
    lightboxClose
  ) {
    let previousFocus = null;

    document.querySelectorAll(".artwork-image").forEach(button => {
      button.addEventListener("click", () => {
        const imagePath = button.dataset.full;

        if (!imagePath) return;

        previousFocus = button;

        lightboxImage.src = imagePath;
        lightboxTitle.textContent =
          button.dataset.title || "Artwork";

        lightbox.hidden = false;
        document.body.style.overflow = "hidden";

        lightboxClose.focus();
      });
    });

    function closeLightbox() {
      lightbox.hidden = true;
      lightboxImage.src = "";
      document.body.style.overflow = "";

      if (previousFocus) {
        previousFocus.focus();
        previousFocus = null;
      }
    }

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  // CHECK FOR MISSING IMAGES
  document.querySelectorAll("img").forEach(image => {
    image.addEventListener("error", () => {
      console.error("Image failed to load:", image.src);
    });
  });

});
```
