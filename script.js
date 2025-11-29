const swiper = new Swiper('.swiper',{
    slidesPerView: 3,
    spaceBetween: 5,
    loop: true,
    clickable: true,
    autoplay:{
        delay: 5000,
        disableOnInteraction: false,
    },
    navigation:{
        nextEl: '.swiper-button-next',
        prevE1: '.swiper-button-prev',
    },

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        // dynamicBullets: true,
    },

    keyboard: {
        enabled: true,
        onlyInViewport: true,
    },
    stimulateTouch: true,
});