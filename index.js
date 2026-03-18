// Scroll effect: solid navbar on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// Mobile hamburger toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const heroImages = [
  "images/background1.jpg",
  "images/background2.jpg",
];

let currentIndex = 0;

function changeHeroBackground() {
  const hero = document.querySelector(".hero");
  hero.style.backgroundImage = `url(${heroImages[currentIndex]})`;
  
  currentIndex = (currentIndex + 1) % heroImages.length;
}

// Change image every 4 seconds
setInterval(changeHeroBackground, 4000);

// Initial image
changeHeroBackground();
// Select the form and message
const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");
function saveReservation(data) {
  // Get existing reservations from localStorage
  let reservations = JSON.parse(localStorage.getItem("reservations")) || [];

  // Add new reservation
  reservations.push(data);

  // Save back to localStorage
  localStorage.setItem("reservations", JSON.stringify(reservations));
}

// Listen for form submission
reservationForm.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent page reload

  // Optional: Collect form values
  const formData = {
    name: this.name.value,
    email: this.email.value,
    phone: this.phone.value,
    date: this.date.value,
    time: this.time.value,
    guests: this.guests.value,
    message: this.message.value
  };

  console.log("Reservation Submitted:", formData); // logs to console
    saveReservation(formData);

  // Show success message
  formMessage.style.display = "block";

  // Reset the form
  this.reset();
});