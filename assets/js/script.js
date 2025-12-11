// Set the current year in the footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Simple demo handler for the contact form
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for your message! This is a demo form for the activity and does not send emails.");
    contactForm.reset();
  });

  const modal = document.getElementById("img-modal");
const modalImg = document.getElementById("modal-img");
const closeModal = document.querySelector(".modal-close");

document.querySelectorAll(".cert-grid img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
  });
});

closeModal.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

}
