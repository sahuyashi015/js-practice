const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Get registration information
  const name = document.getElementById("Name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm").value;

  // Create user object
  const user = {
    name: name,
    email: email,
    password: password,
  };

  // Save user information
  localStorage.setItem("userData", JSON.stringify(user));

  // Go to login page
  window.location.href = "INDEX.HTML";
});
