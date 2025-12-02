const swiperTop = new Swiper('.top__swiper', {
  effect: 'fade',
  autoplay: {
   delay: 3500, // correct property name and value
   disableOnInteraction: false, // correct property name and value
  },
  pagination: {
    el: ".swiper-pagination",
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  
});

const swiperAbout = new Swiper(".about__slider", {
  slidesPerView: 4,
  spaceBetween: 20,
  freeMode: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

document.querySelectorAll('.accordeon__triger').forEach(trigger => {
  trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      content.classList.toggle('active');
  });
});