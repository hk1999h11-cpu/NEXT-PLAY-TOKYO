'use strict';
{
  // firstview

  $(function () {
    $(".title").each(function () {
      const $this = $(this);
      const text = $this.text();
      $this.empty();

      $.each(text.split(""), function (i, char) {
        const $span = $("<span>").text(char);
        const x = (Math.random() - 0.5) * 800;
        const y = (Math.random() - 0.5) * 800;
        $span.css({
          display: "inline-block",
          opacity: 0,
          transform: `translate(${x}px, ${y}px)`
        });
        $this.append($span);
      });

      setTimeout(() => {
        $this.find("span").each(function (i) {
          const randomDuration = 200 + Math.random() * 500;
          const randomDelay = i * 20 + Math.random() * 100;
          $(".title__theme, .title__date").fadeIn(4000);
          $(this).delay(randomDelay).animate(
            { opacity: 1 },
            {
              duration: randomDuration,
              step: function () {
                $(this).css("transform", "translate(0, 0)");
              },
              easing: "swing"
            }
          );
        });
      }, 500);
    });
  });

  
  // floormap
  $(function () {
    const $target = $(".map__stage");
    const OffsetTop = $target.offset().top;
    $(window).on("scroll", function () {
      const scrollPosition = $(this).scrollTop();
      if (scrollPosition > OffsetTop - 500) {
        if (!$target.hasClass("show")) {
          $target.addClass("show");
        }
      }
    });
  });
  
  // Market
  $('.menu__item').slick({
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
  
  // faq
  $(function () {
    $(".faq__subtitle .subtopic:first").addClass("active");
    $(".faq__list:first").addClass("active");
    $(".faq__subtitle .subtopic").on("click", function () {
      let index = $(this).index();
      $(".faq__subtitle .subtopic").removeClass("active");
      $(this).addClass("active");
      $(".faq__list").removeClass("active");
      $(".faq__list").eq(index).addClass("active");
    });
  });

}