// Toggle Menu
const btn = document.getElementById("menuBtn");
const menu = document.getElementById("mobileMenu");

btn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

// Placeholder Carousel
const placeholders = [
  "Search lipsticks...",
  "Search skincare...",
  "Search foundation...",
  "Search beauty products..."
];

let index = 0;
const input = document.getElementById("searchInput");

setInterval(() => {
  index = (index + 1) % placeholders.length;
  input.setAttribute("placeholder", placeholders[index]);
}, 2000);

// ================= CAROUSEL =================
const carousel = document.getElementById("carousel");
const slides = document.querySelectorAll("#carousel > div");

let currentIndex = 0;

function updateSlide() {
  carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Next
document.getElementById("nextBtn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlide();
});

// Prev
document.getElementById("prevBtn").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlide();
});

// Auto Slide
setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlide();
}, 4000);
//swapping animation
const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");

let swapped = false;

setInterval(() => {
  if (!swapped) {
    // Move img1 back
    img1.classList.remove("z-20", "opacity-100");
    img1.classList.add("z-10", "opacity-80", "translate-x-6", "translate-y-6");

    // Bring img2 front
    img2.classList.remove("z-10", "opacity-80");
    img2.classList.add("z-20", "opacity-100", "-translate-x-6", "-translate-y-6");

  } else {
    // Reset
    img1.classList.remove("z-10", "opacity-80", "translate-x-6", "translate-y-6");
    img1.classList.add("z-20", "opacity-100");

    img2.classList.remove("z-20", "opacity-100", "-translate-x-6", "-translate-y-6");
    img2.classList.add("z-10", "opacity-80");
  }

  swapped = !swapped;
}, 3000);

//top categories
let categoryIndex = 0;
const categorySlider = document.getElementById("categorySlider");
const totalCategorySlides = categorySlider.children.length;

function getVisibleCount() {
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function updateCategorySlider() {
  const visible = getVisibleCount();
  const slideWidth = 100 / visible;
  categorySlider.style.transform = `translateX(-${categoryIndex * slideWidth}%)`;
}

function nextCategory() {
  const visible = getVisibleCount();
  if (categoryIndex < totalCategorySlides - visible) {
    categoryIndex++;
  } else {
    categoryIndex = 0;
  }
  updateCategorySlider();
}

function prevCategory() {
  const visible = getVisibleCount();
  if (categoryIndex > 0) {
    categoryIndex--;
  } else {
    categoryIndex = totalCategorySlides - visible;
  }
  updateCategorySlider();
}

/* AUTO LOOP */
setInterval(() => {
  nextCategory();
}, 3000);

window.addEventListener("resize", updateCategorySlider);

//testimony
let tIndex = 0;
const track = document.getElementById("testimonialTrack");
const total = track.children.length;

function updateTestimonial() {
  track.style.transform = `translateX(-${tIndex * 100}%)`;
}

function nextTestimonial() {
  tIndex = (tIndex + 1) % total;
  updateTestimonial();
}

function prevTestimonial() {
  tIndex = (tIndex - 1 + total) % total;
  updateTestimonial();
}

/* AUTO LOOP */
setInterval(() => {
  nextTestimonial();
}, 4000);

/*shop menu*/
function toggleMobileShop() {
  document.getElementById("mobileShopMenu").classList.toggle("hidden");
}
//sortby
const sortSelect = document.getElementById("sortSelect");

sortSelect.addEventListener("change", () => {
  const value = sortSelect.value;

  console.log("Selected:", value);

  // You can later connect real sorting here
});

//faq
function toggleFAQ(el) {
  const answer = el.nextElementSibling;
  const icon = el.querySelector("i");

  answer.classList.toggle("hidden");
  icon.classList.toggle("rotate-180");
}
//user
function togglePassword() {
  const input = document.getElementById("password");
  
  if (input.type === "password") {
    input.type = "text";
  } else {
    input.type = "password";
  }
}

function placeOrder() {
  document.getElementById("orderPopup").classList.remove("hidden");
}

function closePopup() {
  document.getElementById("orderPopup").classList.add("hidden");
}
//faq
function toggleFAQ(el) {
  const answer = el.querySelector("p:last-child");
  answer.classList.toggle("hidden");
}
//cancell
 function cancelOrder() {
    alert("Your order has been cancelled!");
  }
 
