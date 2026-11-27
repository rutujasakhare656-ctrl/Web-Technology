
// Select the login form

const loginForm = document.getElementById("loginForm");

// Add submit event to form

loginForm.addEventListener("submit", function(event) {

    // Prevent page refresh

    event.preventDefault();

    // Get email and password values

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    // Select message element

    const message = document.getElementById("message");

    // Check empty fields

    if (email === "" || password === "") {

        message.style.color = "red";

        message.textContent =
            "Please fill all fields.";

    }

    // Check password length

    else if (password.length < 6) {

        message.style.color = "red";

        message.textContent =
            "Password must contain at least 6 characters.";

    }

    // If all conditions are satisfied

    else {

        message.style.color = "green";

        message.textContent =
            "Login form submitted successfully!";

    }

});
