'use strict';
{
    // header
    $(function () {
        $(".hamburger").on("click", function () {
            $(".nav__list, .nav__item, .hamburger").toggleClass("active");
            $('.nav__item a, .logo svg').on('click', function () {
                $('.nav__list,.nav__item, .hamburger').removeClass('active');
            });
        });
    });

    $(function () {
        const $header = $(".header");
        const headerOffsetTop = $header.offset().top;
        $(window).on("scroll", function () {
            const scrollPosition = $(this).scrollTop();
            if (scrollPosition > headerOffsetTop) {
                if (!$header.hasClass("fixed")) {
                    $header.addClass("fixed");
                }
            } else {
                if ($header.hasClass("fixed")) {
                    $header.removeClass("fixed");
                }
            }
        });
    });
    
}