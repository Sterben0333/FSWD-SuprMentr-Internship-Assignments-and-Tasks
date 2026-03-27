
/* Assignment 02/03/2026 */
/* Assignment name : Interactive Form */
/* Assignment Description : Build a form that validates user input and shows success/error messages */

const form = document.getElementById("myForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let isValid = true;

 
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const phone = document.getElementById("phone");
  const age = document.getElementById("age");
  const gender = document.querySelector('input[name="gender"]:checked');

 
  document.querySelectorAll(".errormessage").forEach(e => e.textContent = "");
  document.querySelectorAll("input").forEach(i => i.classList.remove("error", "success"));

  
  if (name.value.trim() === "") {
    setError(name, "Name is required");
    isValid = false;
  } else {
    setSuccess(name);
  }

 
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    setError(email, "Invalid email");
    isValid = false;
  } else {
    setSuccess(email);
  }


  if (password.value.length < 6) {
    setError(password, "Min 6 characters");
    isValid = false;
  } else {
    setSuccess(password);
  }

  
  const phonePattern = /^[0-9]{10}$/;
  if (!phone.value.match(phonePattern)) {
    setError(phone, "Enter 10-digit number");
    isValid = false;
  } else {
    setSuccess(phone);
  }

  
  if (age.value < 1 || age.value > 120) {
    setError(age, "Enter valid age");
    isValid = false;
  } else {
    setSuccess(age);
  }

 
  if (!gender) {
    document.getElementById("genderError").textContent = "Select gender";
    isValid = false;
  }

  
  if (isValid) {
    document.getElementById("successMsg").style.display = "block";
    form.reset();
  }
});


function setError(input, message) {
  input.classList.add("error");
  input.nextElementSibling.textContent = message;
}

function setSuccess(input) {
  input.classList.add("success");
}