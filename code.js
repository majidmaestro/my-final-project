/* ============================
   Global Navigation Features
============================ */
// Smooth scroll for nav links
document.querySelectorAll('nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Scroll-spy highlight
window.addEventListener("scroll", () => {
  let sections = document.querySelectorAll("section");
  let scrollPos = window.scrollY + 100;
  sections.forEach((sec) => {
    if (
      scrollPos >= sec.offsetTop &&
      scrollPos < sec.offsetTop + sec.offsetHeight
    ) {
      document
        .querySelectorAll("nav a")
        .forEach((a) => a.classList.remove("active"));
      let id = sec.getAttribute("id");
      let activeLink = document.querySelector(`nav a[href="#${id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
});

/* ============================
   index.html Features
============================ */
// Dark mode toggle (bonus feature)
const toggleBtn = document.getElementById("darkModeToggle");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
}

// Gallery hover effect (already styled in CSS, but add JS if needed)
const galleryImages = document.querySelectorAll("#gallery img");
galleryImages.forEach((img) => {
  img.addEventListener("mouseover", () => (img.style.opacity = "0.8"));
  img.addEventListener("mouseout", () => (img.style.opacity = "1"));
});

/* ============================
   join.html Features
============================ */
// Join Fans Club form
const joinForm = document.getElementById("joinForm");
if (joinForm) {
  joinForm.addEventListener("submit", function (e) {
    e.preventDefault();
    // Show success message inside page
    let msgBox = document.createElement("div");
    msgBox.className = "success-message";
    msgBox.textContent = "🎉 Thank you for joining the Fans Club!";
    this.appendChild(msgBox);
    setTimeout(() => msgBox.remove(), 4000);
    this.reset();
  });
}

// Feedback form
const feedbackForm = document.getElementById("feedbackForm");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let msgBox = document.createElement("div");
    msgBox.className = "success-message";
    msgBox.textContent =
      "✅ Thank you for your feedback! We’ll review your issue.";
    this.appendChild(msgBox);
    setTimeout(() => msgBox.remove(), 4000);
    this.reset();
  });
}

/* ============================
   contact.html / shop.html Features
============================ */
// Simple cart functionality
const cartButtons = document.querySelectorAll(".add-to-cart");
const cartCount = document.getElementById("cart-count");

let count = 0;
cartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    count++;
    if (cartCount) cartCount.textContent = count;
    btn.textContent = "Added!";
    setTimeout(() => (btn.textContent = "Add to Cart"), 1500);
  });
});

// Contact form validation
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("contactEmail").value;
    if (!email.includes("@")) {
      alert("❌ Please enter a valid email address.");
      return;
    }
    alert("📩 Thank you for contacting us! We’ll reply soon.");
    this.reset();
  });
}
// Floating cart functionality
const cartItemsList = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const ticketButtons = document.querySelectorAll('.btn-ticket');
const clearBtn = document.getElementById('clear-cart');

let count = 0;

ticketButtons.forEach(button => {
  button.addEventListener('click', () => {
    const matchName = button.previousElementSibling.textContent; // gets the match title
    const li = document.createElement('li');
    li.textContent = matchName;
    cartItemsList.appendChild(li);

    count++;
    cartCount.textContent = count;
    alert(matchName + " added to cart!");
  });
});

if (clearBtn) {
  clearBtn.addEventListener('click', () => {
    cartItemsList.innerHTML = "";
    count = 0;
    cartCount.textContent = count;
    alert("Cart cleared!");
  });
}
