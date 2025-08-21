// Get all modals
var modals = document.getElementsByClassName("modal");

// Get all close buttons
var closeButtons = document.getElementsByClassName("close-modal");

// Function to open modal
function openModal(modalId) {
  document.getElementById(modalId).style.display = "flex";
  document.body.style.overflow = "hidden"; // Prevent scrolling
}

// Add event listeners to close buttons
for (var i = 0; i < closeButtons.length; i++) {
  closeButtons[i].addEventListener("click", function () {
    var modal = this.parentElement.parentElement;
    modal.style.display = "none";
    document.body.style.overflow = "auto"; // Enable scrolling
  });
}

// Close modal when clicking outside
window.addEventListener("click", function (event) {
  for (var i = 0; i < modals.length; i++) {
    if (event.target == modals[i]) {
      modals[i].style.display = "none";
      document.body.style.overflow = "auto"; // Enable scrolling
    }
  }
});
