'use strict';
{
       $('.menu__goods').slick({
            infinite: true,
            speed: 1000,
            slidesToShow: 3,
            autoplay: true,
            autoplaySpeed: 1500,
            responsive: [
                {
                    breakpoint: 1025,
                    settings: {
                        slidesToShow: 2,
                    },
                },
            ],
        });
       $('.menu__food').slick({
            infinite: true,
            speed: 1000,
            slidesToShow: 2,
            autoplay: true,
            autoplaySpeed: 1500,
            responsive: [
                {
                    breakpoint: 1025,
                    settings: {
                        slidesToShow: 2,
                    },
                },
            ],
        });
}