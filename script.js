// Select Contact Form
const contactForm = document.getElementById("contactForm");

// Form Submit Event
contactForm.addEventListener("submit", function(event) {

    // Stop page from refreshing
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    // Check empty fields
    if (name === "" || email === "" || message === "") {

        formMessage.style.color = "red";
        formMessage.textContent = "Please fill in all fields.";

        return;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid email address.";

        return;
    }

    // Success Message
    formMessage.style.color = "green";

    formMessage.textContent =
        "Thank you, " + name + "! Your form is valid.";

    // Clear form fields
    contactForm.reset();

});