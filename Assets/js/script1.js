document.addEventListener("DOMContentLoaded", () => {

  const allProducts = [

    { name: "Lakme", type: "Matte Lipstick", price: 499, image: "Assets/images/lip1.png", category: "lipstick" },
    { name: "Nykaa", type: "Creamy Lipstick", price: 599, image: "Assets/images/lip2.png", category: "lipstick" },
    { name: "Maybelline", type: "Glossy Lipstick", price: 699, image: "Assets/images/lip3.jpg", category: "lipstick" },
    { name: "Sugar", type: "Liquid Lipstick", price: 799, image: "Assets/images/lip4.webp", category: "lipstick" },
    { name: "Huda", type: "Velvet Lipstick", price: 899, image: "Assets/images/lip5.jpg", category: "lipstick" },
    { name: "MAC", type: "Classic Lipstick", price: 1299, image: "Assets/images/lip6.jpg", category: "lipstick" },

    { name: "Plix", type: "Under Eye Patches", price: 749, image: "Assets/images/shopping (20).webp", category: "skincare" },
    { name: "Lakme", type: "Eye Makeup Set", price: 799, image: "Assets/images/shopping (21).webp", category: "skincare" },
    { name: "Minimalist", type: "Eye Cream", price: 749, image: "Assets/images/shopping (22).webp", category: "skincare" },
    { name: "Mamaearth", type: "Face Wash", price: 499, image: "Assets/images/shopping (23).webp", category: "skincare" },
    { name: "Cetaphil", type: "Moisturizer", price: 899, image: "Assets/images/shopping (24).webp", category: "skincare" },
    { name: "Dot & Key", type: "Serum", price: 999, image: "Assets/images/shopping (25).webp", category: "skincare" },

    { name: "Mars", type: "Waterproof Mascara", price: 799, image: "Assets/images/shopping.webp", category: "eye" },
    { name: "Nykaa", type: "Eyeshadow Palette", price: 799, image: "Assets/images/shopping (1).webp", category: "eye" },
    { name: "Lakme", type: "Kajal", price: 299, image: "Assets/images/shopping (2).webp", category: "eye" },
    { name: "Maybelline", type: "Eyeliner", price: 499, image: "Assets/images/shopping (3).webp", category: "eye" },
    { name: "Colorbar", type: "Brow Pencil", price: 399, image: "Assets/images/shopping (4).webp", category: "eye" },
    { name: "Faces", type: "Mascara", price: 599, image: "Assets/images/mars.webp", category: "eye" },

    { name: "Loreal", type: "Shampoo", price: 749, image: "Assets/images/hair1.webp", category: "hair" },
    { name: "Dyson", type: "Hair Styler", price: 799, image: "Assets/images/hair2.webp", category: "hair" },
    { name: "Urban", type: "Hair Dryer", price: 749, image: "Assets/images/hair3.webp", category: "hair" },
    { name: "Bombae", type: "Hair Brush", price: 799, image: "Assets/images/hair4.webp", category: "hair" },
    { name: "Nivea", type: "Shampoo", price: 849, image: "Assets/images/hair5.webp", category: "hair" },
    { name: "Dhathri", type: "Hair Oil", price: 799, image: "Assets/images/hair6.webp", category: "hair" },

    { name: "Denver", type: "Hamilton Perfume", price: 799, image: "Assets/images/perfume1.avif", category: "fragrance" },
    { name: "Beardo", type: "Perfume Combo", price: 849, image: "Assets/images/perfume2.webp", category: "fragrance" },
    { name: "Wild Stone", type: "Ultra Sensual", price: 799, image: "Assets/images/perfume3.webp", category: "fragrance" },
    { name: "Fogg", type: "Body Spray", price: 499, image: "Assets/images/perfume4.webp", category: "fragrance" },
    { name: "Axe", type: "Dark Temptation", price: 599, image: "Assets/images/perfume5.webp", category: "fragrance" },
    { name: "Engage", type: "Pocket Perfume", price: 299, image: "Assets/images/perfume6.webp", category: "fragrance" },

    { name: "Loreal", type: "Press On Nails", price: 749, image: "Assets/images/nail1.webp", category: "nails" },
    { name: "Beromt", type: "Printed Nails", price: 799, image: "Assets/images/nail2.webp", category: "nails" },
    { name: "Pep", type: "Stick Nails", price: 749, image: "Assets/images/nail3.webp", category: "nails" },
    { name: "Mermaid", type: "Acrylic Nails", price: 799, image: "Assets/images/nail4.webp", category: "nails" },
    { name: "Mermaid", type: "Nail Art Kit", price: 849, image: "Assets/images/nail5.webp", category: "nails" },
    { name: "Mermaid", type: "Long Nails Set", price: 799, image: "Assets/images/nail6.jpg", category: "nails" }

  ];

  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");

  const filtered = category
    ? allProducts.filter(p => p.category === category)
    : allProducts;

  renderProducts(filtered);
});


// ✅ RENDER PRODUCTS
function renderProducts(list) {
  const container = document.getElementById("productContainer");
  list.forEach(p => {
  container.innerHTML += `
    <div class="group bg-white p-4 sm:p-5 rounded-2xl border-2 border-pink-500
                shadow-[0_20px_40px_rgba(255,45,111,0.25)]
                transition-all duration-300 hover:-translate-y-2">

      <img src="${p.image}" class="w-full h-40 sm:h-48 object-contain mb-4">

      <h4 class="font-semibold text-sm sm:text-base">${p.name}</h4>
      <p class="text-xs sm:text-sm text-gray-500">${p.type}</p>

      <div class="text-yellow-400 text-xs sm:text-sm my-1">
        <i class="fa fa-star"></i> 4.8
      </div>

      <p class="font-semibold mb-3 text-sm sm:text-base">₹${p.price}</p>

      <button 
        class="add-to-cart bg-pink-500 text-white px-4 py-2 rounded-lg w-full text-sm sm:text-base hover:bg-pink-600"
        data-name="${p.name}"
        data-shade="${p.type}"
        data-price="${p.price}"
        data-image="${p.image}">
        Add to Cart
      </button>

    </div>
  `;
});
}
 
// ✅ ADD TO CART FUNCTION
function addToCart(name, shade, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.name === name && item.shade === shade);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      name,
      shade,
      price: Number(price),
      qty: 1,
      image
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Item added to cart!");
}


// ✅ EVENT DELEGATION (IMPORTANT)
document.addEventListener("click", function (e) {
  const btn = e.target.closest(".add-to-cart");

  if (btn) {
    addToCart(
      btn.dataset.name,
      btn.dataset.shade,
      btn.dataset.price,
      btn.dataset.image
    );
  }
});

// ================= FILTER =================
function applyFilters() {

  let selectedBrands = [...document.querySelectorAll(".brandFilter:checked")]
    .map(el => el.value);

  let selectedPrices = [...document.querySelectorAll(".priceFilter:checked")]
    .map(el => el.value);

  let searchText = document.getElementById("searchInput").value.toLowerCase();

  let filtered = allProducts.filter(p => {

    if (selectedBrands.length && !selectedBrands.includes(p.name)) return false;

    if (selectedPrices.length) {
      let match = false;

      selectedPrices.forEach(range => {
        if (range === "low" && p.price <= 500) match = true;
        if (range === "mid" && p.price > 500 && p.price <= 800) match = true;
        if (range === "high" && p.price > 800) match = true;
      });

      if (!match) return false;
    }

    if (searchText && !p.name.toLowerCase().includes(searchText)) return false;

    return true;
  });

  renderProducts(filtered);
}

// ================= EVENTS =================
document.addEventListener("change", applyFilters);
document.getElementById("searchInput").addEventListener("input", applyFilters);


function toggleFilter() {
  document.getElementById("filterSidebar")
    .classList.toggle("-translate-x-full");
}
// ================= INIT =================
renderProducts(allProducts);
//add to cart
 