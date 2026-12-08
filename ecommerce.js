let cartCount = 0;

function addToCart() {
  cartCount++;
  document.getElementById("cart-count").textContent = cartCount;
}
function shopNow() {
  alert("Redirecting to Shop Page...");
}
const slider = document.getElementById("categorySlider");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let scrollAmount = 0;
const cardWidth = 320;

nextBtn.addEventListener("click", () => {
  scrollAmount += cardWidth;
  slider.style.transform = `translateX(-${scrollAmount}px)`;
});

prevBtn.addEventListener("click", () => {
  scrollAmount -= cardWidth;
  if (scrollAmount < 0) scrollAmount = 0;
  slider.style.transform = `translateX(-${scrollAmount}px)`;
});

  document.querySelectorAll(".wishlist").forEach(icon => {
    icon.addEventListener("click", () => {
      icon.classList.toggle("active");
      icon.textContent = icon.classList.contains("active") ? "♥" : "♡";
    });
  });
  
  const dealEndDate = new Date("2025-12-31T23:59:59").getTime();

  const timer = setInterval(() => {
    const now = new Date().getTime();
    const distance = dealEndDate - now;

    if (distance <= 0) {
      clearInterval(timer);
      document.querySelector(".countdown").innerHTML = "Offer Expired";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").innerText = String(days).padStart(2, "0");
    document.getElementById("hours").innerText = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");
  }, 1000);

 
  let index = 0;
  const totalSlides = slider.children.length;

  function updateSlider() {
    slider.style.transform = `translateX(-${index * 100}%)`;
  }

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % totalSlides;
    updateSlider();
  });

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + totalSlides) % totalSlides;
    updateSlider();
  });
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("testimonialSlider");
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  const cards = document.querySelectorAll(".testimonial-card");
  let currentIndex = 0;

  function updateSlider() {
    const cardWidth = cards[0].offsetWidth + 20; // width + margin
    slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }

  nextBtn.addEventListener("click", () => {
    if (currentIndex < cards.length - 1) {
      currentIndex++;
    } else {
      currentIndex = 0; // loop back
    }
    updateSlider();
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = cards.length - 1; 
    }
    updateSlider();
  });
  setInterval(() => {
    nextBtn.click();
  }, 4000);
});