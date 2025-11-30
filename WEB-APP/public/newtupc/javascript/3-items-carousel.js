$('.news-owl-carousel').owlCarousel({
    loop: true,
    margin: 100,
    autoplay: true,
    autoplayTimeout: 3000,
    nav: false,
    dots: false,
    responsive:{
        0:{
            items:1
        },
        768:{
            items:2
        },
        992:{
            items:3
        }
    }
})
