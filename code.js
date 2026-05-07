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

    updateCartCount(); 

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

    // form vvalidation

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

    // saving members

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

    // success message
    // DOM manipulation 
    joinMessage.textContent =
      `Welcome to FC Maestro Fans Club, ${name}!`;

    joinMessage.style.color = "green";
    joinMessage.style.fontWeight = "bold";
    joinMessage.style.marginTop = "10px";

    // resetting the form

    joinForm.reset();

    // displaying members

    displayMembers();

    updateMemberCount();

  // removing after 3s

    setTimeout(() => {

      joinMessage.textContent = "";

    }, 3000);

  });

}


// display members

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

  // to remove ones information with a button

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


// members account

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


// feedback form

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

    // form validation

    if (issue === "" && feedback === "") {

      feedbackMessage.textContent =
        "Please enter an issue or feedback.";

      feedbackMessage.style.color = "red";

      feedbackMessage.style.fontWeight = "bold";

      return;
    }

    // local storage
    // saving ones login details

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

    // message after one click the button

    feedbackMessage.textContent =
      "Thank you for your feedback!";

    feedbackMessage.style.color = "blue";

    feedbackMessage.style.fontWeight = "bold";

    feedbackMessage.style.marginTop = "10px";

    // resetting the form after one inputs his details

    feedbackForm.reset();


// removing message after 3s
    setTimeout(() => {

      feedbackMessage.textContent = "";

    }, 3000);

  });

}


// button hover effect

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

// this function will run after page loads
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


