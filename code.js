/* ============================
   Navigation (index.html)
============================ */
// Smooth scroll when clicking nav links
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ============================
   Join Page (join.html)
============================ */
// Fans Club form
const joinForm = document.getElementById("joinForm");
if (joinForm) {
  joinForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("🎉 Thank you for joining the Fans Club!");
    this.reset(); // clears the form
  });
}

// Feedback form
const feedbackForm = document.getElementById("feedbackForm");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("✅ Thank you for your feedback!");
    this.reset();
  });
}

/* ============================
   Shop / Contact Page
============================ */
// Simple "Add to Cart" counter
const cartButtons = document.querySelectorAll(".add-to-cart");
const cartCount = document.getElementById("cart-count");
let count = 0;

cartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    count++;
    if (cartCount) {
      cartCount.textContent = count;
    }
    alert("🛒 Item added to cart!");
  });
});

// Contact form validation
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const emailInput = document.getElementById("contactEmail");
    if (emailInput && !emailInput.value.includes("@")) {
      alert("❌ Please enter a valid email address.");
      return;
    }
    alert("📩 Thank you for contacting us!");
    this.reset();
  });
}
