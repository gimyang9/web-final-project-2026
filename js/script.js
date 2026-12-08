
if (document.querySelector(".collection-slider")) {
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



// 문의 폼
const form = document.querySelector("#contact-form");

if (form) {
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





