# FC MAESTRO FOOTBALL CLUB WEBSITE

## Project Description

FC Maestro is a football club website designed to provide fans with an interactive online experience. The website allows users to explore club information, book tickets, join the fans club, and interact with dynamic features powered by JavaScript.

The project demonstrates the use of DOM Manipulation, Event Handling, Form Validation, Local Storage, and dynamic user interaction across multiple pages.

The website contains three main pages:

- **Home Page (`index.html`)** – Displays club information, latest news, gallery, merchandise shop, and interactive buttons.
- **Booking Page (`booking.html`)** – Allows users to book tickets, manage a shopping cart, and view VIP hospitality packages.
- **Join Us Page (`join.html`)** – Allows fans to join the FC Maestro fans club and submit feedback.

---

# Features

## Home Page Features

- Interactive merchandise shop
- Add-to-cart functionality
- Dynamic cart count in navigation bar
- Latest news section
- Gallery section
- Top scorers section

## Booking Page Features

- Ticket booking buttons
- VIP package section that appears dynamically
- Cart system with Local Storage
- Remove items from cart
- Clear cart functionality

## Join Us Page Features

- Fans club registration form
- Feedback submission form
- Form validation
- Dynamic success and error messages
- Displaying registered members dynamically
- Remove member functionality

---

# DOM Manipulation Features

This project uses JavaScript DOM manipulation to:

- Dynamically update cart count
- Show success/error messages
- Change button text after interactions
- Display and remove members dynamically
- Show and hide VIP package sections
- Update page content without refreshing

---

# Event Handling Features

The website uses JavaScript event listeners for:

- Button clicks
- Form submissions
- Hover effects
- Removing cart items
- Removing members
- Showing hidden sections dynamically

---

# Form Validation & Error Handling

The project validates user input before form submission.

Examples include:

- Preventing empty form submission
- Checking valid email format
- Showing error messages dynamically
- Providing user feedback instantly

---

# Local Storage Usage

The project uses `localStorage` to persist data across pages.

Stored data includes:

- Cart items
- Registered fans club members
- User feedback

This allows data to remain available even after refreshing the page.

---

# Technologies Used

- **HTML5** – Structure of the website
- **CSS3** – Styling and responsive layout
- **JavaScript (ES6)** – Interactive functionality

### JavaScript Concepts Used

- DOM Manipulation
- Event Listeners
- Form Validation
- Arrays & Objects
- Local Storage
- Dynamic Element Creation
- Conditional Statements
- Functions

---

# Project Structure

```plaintext
fc-maestro/
│
├── index.html
├── booking.html
├── join.html
├── style.css
├── code.js
├── images/
│   ├── logo.jpg
│   ├── jersey.jpg
│   ├── player1.jpg
│   └── ...
└── README.md
```

---

# Setup Instructions

## Prerequisites

You only need:

- A web browser (Chrome, Firefox, Edge, Safari)
- A code editor (optional)

---

# Installation

## Clone or Download the Project

```bash
git clone https://github.com/majidmaestro/fc-maestro.git
```

OR download the ZIP file and extract it.

---

# Running the Project

1. Open the project folder.
2. Open `index.html` in your browser.
3. Navigate through the website pages.

No server installation is required.

---

# How the Website Works

## Cart System

1. User clicks **Add to Cart**
2. Item is saved in Local Storage
3. Cart count updates instantly
4. Cart items appear on booking page

---

## Fans Club Registration

1. User fills the registration form
2. JavaScript validates the form
3. User receives success/error feedback
4. Data is stored in Local Storage
5. Registered members display dynamically

---

# Known Issues

- Cart data only stores locally on one browser/device
- No backend/database integration yet
- Some images may fail to load if file names are incorrect
- Responsive design can still be improved for smaller devices

---

# Future Improvements

- Add backend database support
- Add user authentication
- Improve mobile responsiveness
- Add online payment integration
- Add match schedules and live scores

---

# Author Information

**Name:** Abdul Majid Abdullahi  
**Email:** abdulmajidabdullahi111@gmail.com  
**GitHub:** https://github.com/majidmaestro

---

# Contact Information

For questions, feedback, or contributions:

- **Email:** abdulmajidabdullahi111@gmail.com
- **GitHub Repository:** https://github.com/majidmaestro/fc-maestro

---

# License

This project is licensed under the MIT License.

---

# Acknowledgements

- Football club websites for inspiration
- JavaScript DOM manipulation tutorials
- Local Storage documentation
- Open-source web development resources

---

# Last Updated

May 2026