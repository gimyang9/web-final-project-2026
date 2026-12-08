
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



