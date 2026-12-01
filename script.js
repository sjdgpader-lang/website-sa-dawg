
// HOW TO 7: Loader - hide the spinner when the page has finished loading
// (a CSS animation also hides it after 5 seconds in case something loads slowly)
var loader = document.getElementById("loader");

function hideLoader() {
    if (loader) {
        loader.classList.add("hide");
    }
}

window.addEventListener("load", hideLoader);
setTimeout(hideLoader, 4000);

// Mobile menu: show/hide the navigation links when the hamburger button is clicked
var togglebtn = document.querySelector(".togglebtn");
var navlinks = document.querySelector(".navlinks");

togglebtn.addEventListener("click", function () {
    this.classList.toggle("click");
    navlinks.classList.toggle("open");
});

// HOW TO 1 and 2: Scroll Indicator (progress bar) and Scroll Back To Top button
var progressBar = document.getElementById("progress-bar");
var scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function () {
    var scrolled = document.documentElement.scrollTop || document.body.scrollTop;
    var pageHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var percent = pageHeight > 0 ? (scrolled / pageHeight) * 100 : 0;

    progressBar.style.width = percent + "%";
    scrollTopBtn.classList.toggle("show", scrolled > 300);
});

scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// HOW TO 4: Accordion (Contact page)
document.querySelectorAll(".accordion-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        var panel = this.nextElementSibling;
        var isOpen = this.classList.toggle("active");

        this.setAttribute("aria-expanded", isOpen);
        panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : null;
    });
});

// HOW TO 5: Copy Text to Clipboard (Contact page)
var copyBtn = document.getElementById("copy-email");

if (copyBtn) {
    var copyLabel = copyBtn.querySelector("span");

    function showCopied() {
        copyBtn.classList.add("copied");
        copyLabel.textContent = "Copied!";
        setTimeout(function () {
            copyBtn.classList.remove("copied");
            copyLabel.textContent = "Copy";
        }, 2000);
    }

    function copyWithFallback(text) {
        var temp = document.createElement("textarea");
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showCopied();
    }

    copyBtn.addEventListener("click", function () {
        var email = copyBtn.dataset.email;

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(email).then(showCopied, function () {
                copyWithFallback(email);
            });
        } else {
            copyWithFallback(email);
        }
    });
}

// HOW TO 6: Lightbox slideshow (Achievements page): click a photo to enlarge it,
// then use the arrows (or the keyboard) to see the other photos of the same achievement
var lightbox = document.getElementById("lightbox");

if (lightbox) {
    var lightboxImg = lightbox.querySelector("img");
    var lightboxCount = document.getElementById("lightbox-count");
    var prevBtn = document.getElementById("lightbox-prev");
    var nextBtn = document.getElementById("lightbox-next");
    var currentPhotos = [];
    var currentIndex = 0;

    function showPhoto(index) {
        currentIndex = (index + currentPhotos.length) % currentPhotos.length;
        var photo = currentPhotos[currentIndex];

        lightboxImg.src = photo.src;
        lightboxImg.alt = photo.alt;
        lightboxCount.textContent = (currentIndex + 1) + " / " + currentPhotos.length;

        var hasMany = currentPhotos.length > 1;
        prevBtn.style.display = hasMany ? "" : "none";
        nextBtn.style.display = hasMany ? "" : "none";
    }

    function closeLightbox() {
        lightbox.classList.remove("show");
    }

    document.querySelectorAll(".gallery").forEach(function (gallery) {
        var photos = Array.from(gallery.querySelectorAll("img"));

        photos.forEach(function (photo, index) {
            photo.addEventListener("click", function () {
                currentPhotos = photos;
                showPhoto(index);
                lightbox.classList.add("show");
            });
        });
    });

    prevBtn.addEventListener("click", function () {
        showPhoto(currentIndex - 1);
    });

    nextBtn.addEventListener("click", function () {
        showPhoto(currentIndex + 1);
    });

    // click the dark background or the X to close
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox || e.target.classList.contains("lightbox-close")) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (!lightbox.classList.contains("show")) {
            return;
        }
        if (e.key === "Escape") {
            closeLightbox();
        } else if (e.key === "ArrowLeft") {
            showPhoto(currentIndex - 1);
        } else if (e.key === "ArrowRight") {
            showPhoto(currentIndex + 1);
        }
    });
}

// HOW TO 8: Filter Elements (Skills page)
var filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        var filter = this.dataset.filter;

        filterButtons.forEach(function (b) {
            b.classList.remove("active");
        });
        this.classList.add("active");

        document.querySelectorAll(".card-grid .card").forEach(function (card) {
            var show = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("hide", !show);
        });
    });
});

// HOW TO 9: Modal Image (Home page): click the profile picture to enlarge it
var imageModal = document.getElementById("image-modal");
var profileImg = document.getElementById("profile-img");

if (imageModal && profileImg) {
    var modalImg = document.getElementById("modal-img");
    var modalCaption = document.getElementById("modal-caption");

    function closeModal() {
        imageModal.classList.remove("show");
    }

    profileImg.addEventListener("click", function () {
        modalImg.src = profileImg.src;
        modalImg.alt = profileImg.alt;
        modalCaption.textContent = profileImg.dataset.caption || profileImg.alt;
        imageModal.classList.add("show");
    });

    imageModal.addEventListener("click", closeModal);

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            closeModal();
        }
    });
}

// HOW TO 11: Read More / Read Less (Achievements page)
document.querySelectorAll(".read-more-text").forEach(function (text) {
    var button = text.nextElementSibling;

    // hide the button when the whole text already fits
    function checkText() {
        if (!text.classList.contains("expanded")) {
            button.hidden = text.scrollHeight <= text.clientHeight + 1;
        }
    }

    checkText();
    window.addEventListener("load", checkText);
    window.addEventListener("resize", checkText);

    button.addEventListener("click", function () {
        var expanded = text.classList.toggle("expanded");
        button.textContent = expanded ? "Read less" : "Read more";
    });
});

// HOW TO 12: Alert that can be closed (Contact page)
var contactAlert = document.getElementById("contact-alert");
var alertClose = document.getElementById("alert-close");

if (contactAlert && alertClose) {
    alertClose.addEventListener("click", function () {
        contactAlert.classList.add("hide");
        setTimeout(function () {
            contactAlert.style.display = "none";
        }, 400);
    });
}
