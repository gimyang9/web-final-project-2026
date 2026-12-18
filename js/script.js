if (document.querySelector(".collection-slider") !== null) {
    const swiper = new Swiper(".collection-slider", {
        slidesPerView: 1,
        spaceBetween: 24,

        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },

        breakpoints: {
            768: {
                slidesPerView: 2
            },
            1440: {
                slidesPerView: 3
            }
        }
    });
}


const form = document.querySelector("#contact-form");

if (form !== null) {
    const submitBtn = document.querySelector(".submit-btn");
    const modal = document.querySelector("#contact-modal");
    const closeBtn = document.querySelector("#contact-modal .close");

    submitBtn.addEventListener("click", function () {
        if (form.reportValidity()) {
            modal.classList.add("open");
        }
    });

    closeBtn.addEventListener("click", function () {
        modal.classList.remove("open");
    });
}


const collectionModal = document.querySelector("#collection-modal");

if (collectionModal !== null) {
    const details = document.querySelectorAll(".product-detail");
    const closeBtn = document.querySelector("#collection-modal .close");

    function showDetail(btnId, detailId) {
        const btn = document.querySelector(btnId);
        const detail = document.querySelector(detailId);

        btn.addEventListener("click", function () {
            detail.classList.add("open");
            collectionModal.classList.add("open");
        });
    }

    showDetail("#classic", "#classic-detail");
    showDetail("#natural", "#natural-detail");
    showDetail("#pure", "#pure-detail");
    showDetail("#soft", "#soft-detail");
    showDetail("#modern", "#modern-detail");
    showDetail("#cream", "#cream-detail");

    closeBtn.addEventListener("click", function () {
        collectionModal.classList.remove("open");

        details.forEach(function (detail) {
            detail.classList.remove("open");
        });
    });
}


const menuBtn = document.querySelector(".menu-btn");
const gnb = document.querySelector(".gnb");
const menuLinks = document.querySelectorAll(".gnb a");

menuBtn.addEventListener("click", function () {
    gnb.classList.toggle("open");
});

menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        gnb.classList.remove("open");
    });
});


const themeBtn = document.querySelector(".theme-btn");
const body = document.querySelector("body");

themeBtn.addEventListener("click", function () {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        themeBtn.textContent = "라이트모드";
    } else {
        themeBtn.textContent = "다크모드";
    }
});
