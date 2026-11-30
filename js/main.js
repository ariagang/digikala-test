const productBreakpoints = (desktop, spaceBetween) => ({
  0: { slidesPerView: 2.2, spaceBetween: 3 },
  480: { slidesPerView: 3.2, spaceBetween: 3 },
  768: { slidesPerView: 4.6, spaceBetween },
  1024: { slidesPerView: desktop * 0.8, spaceBetween },
  1300: { slidesPerView: desktop, spaceBetween },
});

const swiperConfigs = {
  main: {
    centeredSlides: true,
    autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { el: ".swiper-pagination", clickable: true },
  },
  amazing: { breakpoints: productBreakpoints(7.6, 3) },
  vitamine: { breakpoints: productBreakpoints(7.2, 30) },
  favorites: {
    spaceBetween: 10,
    breakpoints: {
      0: { slidesPerView: 1 },
      640: { slidesPerView: 2 },
      992: { slidesPerView: 3 },
      1300: { slidesPerView: 4 },
    },
  },
};

document.querySelectorAll("[data-swiper]").forEach((el) => {
  const config = swiperConfigs[el.dataset.swiper];
  new Swiper(el, {
    navigation: {
      nextEl: el.querySelector(".swiper-button-next"),
      prevEl: el.querySelector(".swiper-button-prev"),
    },
    ...config,
  });
});

document.querySelectorAll(".mega-menu").forEach((menu) => {
  const cats = menu.querySelectorAll(".mega-cat");
  const panels = menu.querySelectorAll(".mega-panel");

  const activate = (cat) => {
    cats.forEach((c) => c.classList.toggle("is-active", c === cat));
    panels.forEach((p) =>
      p.classList.toggle("is-active", p.dataset.panel === cat.dataset.target)
    );
  };

  cats.forEach((cat) => {
    cat.addEventListener("mouseenter", () => activate(cat));
    cat.addEventListener("focusin", () => activate(cat));
  });
});

document.querySelectorAll(".bs-tabs").forEach((tabs) => {
  const items = tabs.querySelectorAll(".bs-tab");
  items.forEach((tab) =>
    tab.addEventListener("click", () =>
      items.forEach((t) => t.classList.toggle("is-active", t === tab))
    )
  );
});
