(() => {
  const SLIDES = [
    {
      tag: "New Season · Look 01",
      subtitle: "WOMEN",
      title: "STYLE WEAR",
      desc: "Breathable street-to-studio silhouettes crafted with soft stretch fabrics for effortless everyday movement and comfort.",
      price: "$68.00",
      score: "4.6 / 5",
      votes: 19,
    },
    {
      tag: "Studio Edit · Look 02",
      subtitle: "ACTIVE",
      title: "MOTION SET",
      desc: "Lightweight layered knitwear designed for dynamic flexibility, moisture control, and all-day urban versatility.",
      price: "$74.00",
      score: "4.8 / 5",
      votes: 27,
    },
    {
      tag: "Minimalist · Look 03",
      subtitle: "URBAN",
      title: "FLEX DRAPE",
      desc: "Relaxed high-rise lounge trousers paired with sculpted athletic cuts for a calm, balanced silhouette.",
      price: "$82.00",
      score: "4.7 / 5",
      votes: 34,
    },
    {
      tag: "Limited · Look 04",
      subtitle: "ESSENTIAL",
      title: "CORE FIT",
      desc: "Soft-touch cotton blend essentials finished in clean tones to keep your wardrobe timeless and comfortable.",
      price: "$64.00",
      score: "4.9 / 5",
      votes: 41,
    },
  ];

  const root = document.documentElement;
  const slideTag = document.getElementById("slideTag");
  const heroTitle = document.getElementById("heroTitle");
  const heroDesc = document.getElementById("heroDesc");
  const heroPrice = document.getElementById("heroPrice");
  const ratingScore = document.getElementById("ratingScore");
  const ratingVotes = document.getElementById("ratingVotes");
  const slideButtons = document.querySelectorAll(".slide-num");
  const slideDots = document.querySelectorAll(".slide-dot");
  const prevBtn = document.getElementById("prevSlideBtn");
  const nextBtn = document.getElementById("nextSlideBtn");

  const addToCartBtn = document.getElementById("addToCartBtn");
  const cartBadge = document.getElementById("cartBadge");
  const bagBtn = document.getElementById("bagBtn");
  const wishlistBtn = document.getElementById("wishlistBtn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const toastEl = document.getElementById("toast");

  const navCheckbox = document.getElementById("checkbox");
  const navLinks = document.querySelectorAll(".navbar ul a");
  const starInputs = document.querySelectorAll('.rating input[name="star-radio"]');

  let currentSlide = 0;
  let cartCount = 0;
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function triggerAnim(el, className) {
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function renderSlide(index) {
    currentSlide = (index + SLIDES.length) % SLIDES.length;
    const item = SLIDES[currentSlide];

    slideTag.textContent = item.tag;
    heroTitle.innerHTML = `<span id="heroSubtitle">${item.subtitle}</span>${item.title}`;
    heroDesc.textContent = item.desc;
    heroPrice.textContent = item.price;
    ratingScore.textContent = item.score;
    ratingVotes.textContent = `${item.votes} votes`;

    [heroTitle, heroDesc, heroPrice].forEach((el) => triggerAnim(el, "is-swapping"));

    slideButtons.forEach((btn, idx) => {
      const active = idx === currentSlide;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    slideDots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === currentSlide);
    });
  }

  slideButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = Number(btn.dataset.slide);
      if (target !== currentSlide) renderSlide(target);
    });
  });

  prevBtn.addEventListener("click", () => renderSlide(currentSlide - 1));
  nextBtn.addEventListener("click", () => renderSlide(currentSlide + 1));

  addToCartBtn.addEventListener("click", () => {
    cartCount += 1;
    cartBadge.textContent = String(cartCount);
    cartBadge.classList.add("has-items");
    triggerAnim(bagBtn, "is-bouncing");
    showToast(`Added "${SLIDES[currentSlide].subtitle} ${SLIDES[currentSlide].title}" to cart`);
  });

  wishlistBtn.addEventListener("click", () => {
    const saved = wishlistBtn.classList.toggle("is-saved");
    wishlistBtn.setAttribute("aria-pressed", String(saved));
    const icon = wishlistBtn.querySelector("i");
    const label = wishlistBtn.querySelector("span");

    icon.classList.toggle("fa-regular", !saved);
    icon.classList.toggle("fa-solid", saved);
    triggerAnim(icon, "is-popping");

    label.textContent = saved ? "Saved to wishlist" : "Save to wishlist";
    showToast(saved ? "Saved to your wishlist" : "Removed from wishlist");
  });

  starInputs.forEach((input) => {
    input.addEventListener("change", () => {
      const stars = Number(input.value);
      const item = SLIDES[currentSlide];
      const nextVotes = item.votes + 1;
      ratingVotes.textContent = `${nextVotes} votes`;
      ratingScore.textContent = `${stars}.0 / 5`;
      showToast(`Thanks for rating ${stars} / 5 stars!`);
    });
  });

  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    const icon = themeToggleBtn.querySelector("i");
    icon.classList.toggle("fa-moon", !isDark);
    icon.classList.toggle("fa-sun", isDark);
  }

  const savedTheme = localStorage.getItem("dummy-theme");
  if (savedTheme === "dark") applyTheme("dark");

  themeToggleBtn.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("dummy-theme", nextTheme);
    showToast(nextTheme === "dark" ? "Eye-comfort dark mode enabled" : "Warm daylight mode enabled");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      if (navCheckbox) navCheckbox.checked = false;
    });
  });
})();
