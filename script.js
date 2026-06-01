const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const current = button.closest(".faq-item");
    const wasOpen = current.classList.contains("open");

    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("open");
      item.querySelector("i").className = "fa-solid fa-chevron-down";
    });

    if (!wasOpen) {
      current.classList.add("open");
      button.querySelector("i").className = "fa-solid fa-chevron-up";
    }
  });
});


const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

if(menuBtn && nav){
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');

    const icon = menuBtn.querySelector('i');

    if(nav.classList.contains('open')){
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    }else{
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }

  });
}

const sliders = [
  { container: '.offer-grid', prev: '.offers .arrow.left', next: '.offers .arrow.right' },
  { container: '.dest-grid', prev: '.destinations .arrow.left', next: '.destinations .arrow.right' }
];

sliders.forEach(slider => {
  const container = document.querySelector(slider.container);
  const prevBtn = document.querySelector(slider.prev);
  const nextBtn = document.querySelector(slider.next);

  if (container && prevBtn && nextBtn) {
    nextBtn.addEventListener('click', () => container.scrollBy({ left: container.clientWidth * 0.8, behavior: 'smooth' }));
    prevBtn.addEventListener('click', () => container.scrollBy({ left: -container.clientWidth * 0.8, behavior: 'smooth' }));
  }
});

const slider = document.querySelector(".offer-grid");
const leftBtn = document.querySelector(".arrow.left");
const rightBtn = document.querySelector(".arrow.right");

let scrollAmount = 0;

rightBtn.addEventListener("click", () => {
  scrollAmount += 300;
  slider.style.transform = `translateX(-${scrollAmount}px)`;
});

leftBtn.addEventListener("click", () => {
  scrollAmount -= 300;

  if(scrollAmount < 0){
    scrollAmount = 0;
  }

  slider.style.transform = `translateX(-${scrollAmount}px)`;
});

const destSlider = document.querySelector(".dest-grid");
const destLeft = document.querySelector(".destinations .arrow.left");
const destRight = document.querySelector(".destinations .arrow.right");

let destScroll = 0;

destRight.addEventListener("click", () => {
  destScroll += 260;
  destSlider.style.transform = `translateX(-${destScroll}px)`;
});

destLeft.addEventListener("click", () => {
  destScroll -= 260;

  if(destScroll < 0){
    destScroll = 0;
  }

  destSlider.style.transform = `translateX(-${destScroll}px)`;
});