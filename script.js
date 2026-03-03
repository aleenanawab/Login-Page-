// Correct credentials
let correctUsername = "admin";
let correctPassword = "1234";

// Get form element
let form = document.getElementById("loginForm");

// Listen when form is submitted
form.addEventListener("submit", function(event) {

  // Stop page from refreshing
  event.preventDefault();

  // Get user input values
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  // Get message element
  let message = document.getElementById("message");

  // Check login
  if (username === correctUsername && password === correctPassword) {
    message.textContent = "Login Successful";
    message.style.color = "green";
  } else {
    message.textContent = "Invalid Credentials";
    message.style.color = "red";
  }

});