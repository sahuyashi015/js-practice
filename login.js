const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Get login information
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("password").value;

  // Get registered user information
  const savedUser = JSON.parse(localStorage.getItem("userData"));

  // Check user information
  if (savedUser === null) {
    alert("Please Register First!");
  } else if (email === savedUser.email && password === savedUser.password) {
    alert("Login Successfully!");
  } else {
    alert("Invalid Email or Password!");
  }
});
