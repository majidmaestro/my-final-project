// 1. index.html
// -doing buttons inside the index.html
const buttons = document.querySelectorAll(".btn-cart");

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const countEl = document.getElementById("cartCount");

  if (countEl) {
    countEl.textContent = cart.length;
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = button.dataset.price;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({ name, price });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount(); // 🔥 THIS updates nav number instantly

    alert(name + " added to cart!");
  });
});

updateCartCount();

// clearing the cart
const clearBtn = document.getElementById("clearCart");

if (clearBtn) {
  clearBtn.addEventListener("click", () => {
    // remove cart from storage
    localStorage.removeItem("cart");

    // optional: reset UI immediately
    const cartList = document.getElementById("cartList");
    if (cartList) {
      cartList.innerHTML = "";
    }

    // reset cart count in navbar
    const countEl = document.getElementById("cartCount");
    if (countEl) {
      countEl.textContent = 0;
    }

    alert("Cart cleared!");
  });
}

// booking.html

const ticketButtons = document.querySelectorAll(".get-ticket");

ticketButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const match = button.dataset.match;

    // What happens when user clicks
    alert("Ticket booked for: " + match);

    // Optional: change button text
    button.textContent = "Booked ✔";

    // Optional: disable button after click
    button.disabled = true;

    button.style.backgroundColor = "gray";
  });
});

// showing hidden section when one presses the view package button
const btn = document.getElementById("viewPackagesBtn");
const vipSection = document.getElementById("vipPackages");

btn.addEventListener("click", () => {
  // toggle visibility
  if (vipSection.style.display === "none") {
    vipSection.style.display = "block";
    btn.textContent = "Hide Packages";
  } else {
    vipSection.style.display = "none";
    btn.textContent = "View Packages";
  }
});
// 3.join.html 
// making the page interactive
/* =========================================
   JOIN FANS CLUB FORM
========================================= */

const joinForm = document.getElementById("joinForm");

if (joinForm) {

  joinForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const player = document.getElementById("player").value.trim();

    // Validation
    if (name === "" || email === "") {
      alert("Please fill in all required fields.");
      return;
    }

    // Email validation
    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }

    // Create user object
    const member = {
      name,
      email,
      favoritePlayer: player
    };

    // Save to localStorage
    let members = JSON.parse(localStorage.getItem("members")) || [];

    members.push(member);

    localStorage.setItem("members", JSON.stringify(members));

    // Success message
    alert(`Welcome to FC Maestro Fans Club, ${name}!`);

    // Reset form
    joinForm.reset();

    // Display members instantly
    displayMembers();
  });

}


/* =========================================
   DISPLAY MEMBERS ON PAGE
========================================= */

function displayMembers() {

  // Create section only if it doesn't exist
  let memberSection = document.getElementById("memberList");

  if (!memberSection) {

    memberSection = document.createElement("div");
    memberSection.id = "memberList";

    document.body.appendChild(memberSection);
  }

  // Get members
  let members = JSON.parse(localStorage.getItem("members")) || [];

  // Clear old content
  memberSection.innerHTML = "<h2>Fans Club Members</h2>";

  // Display each member
  members.forEach((member, index) => {

    const card = document.createElement("div");

    card.innerHTML = `
      <p><strong>Name:</strong> ${member.name}</p>
      <p><strong>Email:</strong> ${member.email}</p>
      <p><strong>Favorite Player:</strong> ${member.favoritePlayer}</p>
      <button class="remove-member" data-index="${index}">
        Remove
      </button>
      <hr>
    `;

    memberSection.appendChild(card);
  });

  // Remove member buttons
  const removeButtons = document.querySelectorAll(".remove-member");

  removeButtons.forEach((button) => {

    button.addEventListener("click", () => {

      let members = JSON.parse(localStorage.getItem("members")) || [];

      const index = button.dataset.index;

      members.splice(index, 1);

      localStorage.setItem("members", JSON.stringify(members));

      displayMembers();

      alert("Member removed successfully.");
    });

  });
}


/* =========================================
   FEEDBACK FORM
========================================= */

const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {

  feedbackForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const issue = document.getElementById("issue").value.trim();
    const feedback = document.getElementById("feedback").value.trim();

    // Validation
    if (issue === "" && feedback === "") {
      alert("Please enter an issue or feedback.");
      return;
    }

    // Save feedback
    const feedbackData = {
      issue,
      feedback
    };

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

    feedbacks.push(feedbackData);

    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    alert("Thank you for your feedback!");

    feedbackForm.reset();
  });

}


/* =========================================
   RUN WHEN PAGE LOADS
========================================= */

displayMembers();