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
// const btn = document.getElementById("viewPackagesBtn");

// const vipSection = document.getElementById("vipPackages");
// if (btn && vipSection) {
//   btn.addEventListener("click", () => {
//     if (vipSection.style.display === "none") {
//       vipSection.style.display = "block";

//       btn.textContent = "Hide Packages";
//     } else {
//       vipSection.style.display = "none";

//       btn.textContent = "View Packages";
//     }
//   });
// }
// 3.join.html
/* JOIN FANS CLUB FORM */

const joinForm = document.getElementById("joinForm");

if (joinForm) {

  joinForm.addEventListener("submit", (e) => {

    e.preventDefault();

    // Get input values
    const name =
      document.getElementById("name").value.trim();

    const email =
      document.getElementById("email").value.trim();

    const player =
      document.getElementById("player").value.trim();

    // Message area
    const joinMessage =
      document.getElementById("joinMessage");

    /* =========================
       VALIDATION
    ========================= */

    if (name === "" || email === "") {

      joinMessage.textContent =
        "Please fill in all required fields.";

      joinMessage.style.color = "red";
      joinMessage.style.fontWeight = "bold";

      return;
    }

    // Email validation
    if (!email.includes("@")) {

      joinMessage.textContent =
        "Please enter a valid email address.";

      joinMessage.style.color = "red";
      joinMessage.style.fontWeight = "bold";

      return;
    }

    /* =========================
       SAVE MEMBER
    ========================= */

    const member = {
      name,
      email,
      favoritePlayer: player
    };

    let members =
      JSON.parse(localStorage.getItem("members"))
      || [];

    members.push(member);

    localStorage.setItem(
      "members",
      JSON.stringify(members)
    );

    /* =========================
       SUCCESS MESSAGE
    ========================= */
    // DOM manipulation 
    joinMessage.textContent =
      `Welcome to FC Maestro Fans Club, ${name}!`;

    joinMessage.style.color = "green";
    joinMessage.style.fontWeight = "bold";
    joinMessage.style.marginTop = "10px";

    /* =========================
       RESET FORM
    ========================= */

    joinForm.reset();

    /* =========================
       DISPLAY MEMBERS
    ========================= */

    displayMembers();

    updateMemberCount();

    /* =========================
       REMOVE MESSAGE AFTER 3s
    ========================= */

    setTimeout(() => {

      joinMessage.textContent = "";

    }, 3000);

  });

}


/* =========================================
   DISPLAY MEMBERS
========================================= */

function displayMembers() {

  let memberSection =
    document.getElementById("memberList");

  // Create section if it doesn't exist
  if (!memberSection) {

    memberSection =
      document.createElement("div");

    memberSection.id = "memberList";

    document.body.appendChild(memberSection);
  }

  // Get members
  let members =
    JSON.parse(localStorage.getItem("members"))
    || [];

  // Clear previous content
  memberSection.innerHTML =
    "<h2>Fans Club Members</h2>";

  // Display each member
  members.forEach((member, index) => {

    const card =
      document.createElement("div");

    card.innerHTML = `
      <p><strong>Name:</strong> ${member.name}</p>

      <p><strong>Email:</strong> ${member.email}</p>

      <p><strong>Favorite Player:</strong>
      ${member.favoritePlayer}</p>

      <button class="remove-member"
      data-index="${index}">
        Remove
      </button>

      <hr>
    `;

    memberSection.appendChild(card);

  });

  /* =========================
     REMOVE MEMBER BUTTONS
  ========================= */

  const removeButtons =
    document.querySelectorAll(".remove-member");

  removeButtons.forEach((button) => {

    button.addEventListener("click", () => {

      let members =
        JSON.parse(localStorage.getItem("members"))
        || [];

      const index =
        button.dataset.index;

      members.splice(index, 1);

      localStorage.setItem(
        "members",
        JSON.stringify(members)
      );

      displayMembers();

      updateMemberCount();

    });

  });

}


/* =========================================
   MEMBER COUNT
========================================= */

function updateMemberCount() {

  let members =
    JSON.parse(localStorage.getItem("members"))
    || [];

  const count =
    document.getElementById("memberCount");

  if (count) {

    count.textContent =
      members.length;
  }

}


/* =========================================
   FEEDBACK FORM
========================================= */

const feedbackForm =
  document.getElementById("feedbackForm");

if (feedbackForm) {

  feedbackForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const issue =
      document.getElementById("issue").value.trim();

    const feedback =
      document.getElementById("feedback").value.trim();

    const feedbackMessage =
      document.getElementById("feedbackMessage");

    /* =========================
       VALIDATION
    ========================= */

    if (issue === "" && feedback === "") {

      feedbackMessage.textContent =
        "Please enter an issue or feedback.";

      feedbackMessage.style.color = "red";

      feedbackMessage.style.fontWeight = "bold";

      return;
    }

    /* =========================
       SAVE FEEDBACK
    ========================= */

    const feedbackData = {
      issue,
      feedback
    };

    let feedbacks =
      JSON.parse(localStorage.getItem("feedbacks"))
      || [];

    feedbacks.push(feedbackData);

    localStorage.setItem(
      "feedbacks",
      JSON.stringify(feedbacks)
    );

    /* =========================
       SUCCESS MESSAGE
    ========================= */

    feedbackMessage.textContent =
      "Thank you for your feedback!";

    feedbackMessage.style.color = "blue";

    feedbackMessage.style.fontWeight = "bold";

    feedbackMessage.style.marginTop = "10px";

    /* =========================
       RESET FORM
    ========================= */

    feedbackForm.reset();

    /* =========================
       REMOVE MESSAGE AFTER 3s
    ========================= */

    setTimeout(() => {

      feedbackMessage.textContent = "";

    }, 3000);

  });

}


/* =========================================
   BUTTON HOVER EFFECTS
========================================= */

const hoverButtons =
  document.querySelectorAll("button");

hoverButtons.forEach((button) => {

  button.addEventListener("mouseover", () => {

    button.style.transform =
      "scale(1.05)";

    button.style.transition =
      "0.3s";

  });

  button.addEventListener("mouseout", () => {

    button.style.transform =
      "scale(1)";
  });

});


/* =========================================
   RUN FUNCTIONS WHEN PAGE LOADS
========================================= */

displayMembers();

updateMemberCount();

// showing hidden section when one presses the view package button
const btn = document.getElementById("viewPackagesBtn");

const vipSection = document.getElementById("vipPackages");
if (btn && vipSection) {
  btn.addEventListener("click", () => {
    if (vipSection.style.display === "none") {
      vipSection.style.display = "block";

      btn.textContent = "Hide Packages";
    } else {
      vipSection.style.display = "none";

      btn.textContent = "View Packages";
    }
  });
}

