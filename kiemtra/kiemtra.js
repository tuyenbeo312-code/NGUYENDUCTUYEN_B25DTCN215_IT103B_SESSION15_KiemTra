const form = document.getElementById("form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const handleSubmit = (event) => {
  event.preventDefault();

  const emailValue = emailInput.value;
  const passwordValue = passwordInput.value;

  const user = {
    email: emailValue,
    password: passwordValue,
  };

  console.log("user", user);
};

form.addEventListener("submit", handleSubmit);
