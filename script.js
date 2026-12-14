const form = document.getElementById("signup-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");


function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

function showError() {
  emailError.classList.remove("hidden");
  emailInput.classList.add("invalid");
}

function hideError() {
  emailError.classList.add("hidden");
  emailInput.classList.remove("invalid");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (isValidEmail(email)) {
    hideError();
    alert("Valid email: " + email);
  } else {
    showError();
  }
});


emailInput.addEventListener("input", function () {
  if (isValidEmail(emailInput.value.trim())) {
    hideError();
  }
});

document.getElementById("phone-button").addEventListener("click", function () {
  alert("Sign up with phone number");
});

document.getElementById("google-button").addEventListener("click", function () {
  alert("Sign up with Google");
});

document.getElementById("apple-button").addEventListener("click", function () {
  alert("Sign up with Apple");
});
