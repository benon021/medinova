(function ($) {
    "use strict";

    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });


    // Date and time picker
    $('.date').datetimepicker({
        format: 'L'
    });
    $('.time').datetimepicker({
        format: 'LT'
    });


    // Scroll behavior for back to top and sticky nav
    $(window).scroll(function () {
        if ($(this).scrollTop() > 40) {
            $('.sticky-top').addClass('nav-scrolled');
        } else {
            $('.sticky-top').removeClass('nav-scrolled');
        }

        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });


    // Team carousel
    $(".team-carousel, .related-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 45,
        dots: false,
        loop: true,
        nav: true,
        navText: [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0: {
                items: 1
            },
            992: {
                items: 2
            }
        }
    });

    // Service carousel
    $(".service-carousel").owlCarousel({
        autoplay: true,
        autoplayTimeout: 3000,
        smartSpeed: 1000,
        margin: 30,
        dots: false,
        loop: true,
        nav: false,
        responsive: {
            0: {
                items: 1.5,
                margin: 15
            },
            768: {
                items: 2,
                margin: 30
            },
            992: {
                items: 3,
                margin: 30
            }
        }
    });

    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        smartSpeed: 1000,
        items: 1,
        dots: true,
        loop: true,
    });

})(jQuery);


// Global loader script
$(window).on('load', function () {
    $('#global-loader').addClass('hidden');
});

// Custom Typewriter Effect
$(document).ready(function() {
    const typeWriterElement = document.getElementById('typewriter-text');
    if (typeWriterElement) {
        // Clean up newlines from HTML to avoid weird spacing
        const textToType = typeWriterElement.innerHTML.trim().replace(/\s+/g, ' ');
        typeWriterElement.innerHTML = '';
        let i = 0;
        let isDeleting = false;
        
        function typeWriter() {
            let speed = 40; // Typing speed
            
            if (isDeleting) {
                typeWriterElement.innerHTML = textToType.substring(0, i - 1) + '<span style="border-right: 2px solid #FF9800; padding-right: 2px;"></span>';
                i--;
                speed = 15; // Deleting is faster
            } else {
                typeWriterElement.innerHTML = textToType.substring(0, i + 1) + '<span style="border-right: 2px solid #FF9800; padding-right: 2px;"></span>';
                i++;
            }
            
            if (!isDeleting && i === textToType.length) {
                speed = 4000; // Pause at end before deleting
                isDeleting = true;
            } else if (isDeleting && i === 0) {
                speed = 1000; // Pause at start before typing again
                isDeleting = false;
            }
            
            setTimeout(typeWriter, speed);
        }
        
        // Start after a short delay
        setTimeout(typeWriter, 1500);
    }
});
