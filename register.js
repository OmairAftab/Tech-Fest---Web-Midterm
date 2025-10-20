
const fullname = document.getElementById("fullname");
const nameError=document.getElementById("nameerror");

function validateName() {
  const nameValue = fullname.value.trim();
  if (nameValue === "") {
    
    nameError.innerHTML = "Full name cannot be empty.";
    return false;
  } else if (!/^[A-Za-z\s]+$/.test(nameValue)) {
    nameError.innerHTML = "Name must contain only letters.";
    return false;
  } else {
    nameError.textContent = "";
    return true;
  }
}

fullname.addEventListener("input", validateName); //realtime checking k liye
fullname.addEventListener("input", checkFormValidity);
  









const email = document.getElementById("email");
const emailError=document.getElementById("emailerror");

function validateEmail() {
  const emailValue = email.value.trim();
  const emailPattern = /^[a-zA-Z0-9._%+-:;!&()]+@(gmail\.com|university\.edu)$/; 
  if (emailValue === "") {
    emailError.textContent = "Email cannot be empty.";
    return false;
  } else if (!emailPattern.test(emailValue)) {
    emailError.textContent = "Use a valid email (e.g. student@gmail.com or student@university.edu).";
    return false;
  } else {
    emailError.textContent = "";
    return true;
  }
}

email.addEventListener("input", validateEmail);
email.addEventListener("input", checkFormValidity);












const phone = document.getElementById("phone");
const phoneError=document.getElementById("phoneerror");


function validatePhone() {
  const phoneValue = phone.value.trim();
  if (phoneValue === "") {
    phoneError.textContent = "Phone number is required.";
    return false;
  } else if (!/^\d{11}$/.test(phoneValue)) {
    phoneError.textContent = "Phone number must be exactly 11 digits.";
    return false;
  }  else if (!/^[0-9]+$/.test(phoneValue)) {
    phoneError.textContent = "Only numbers are allowed.";
    return false;
  } else {
    phoneError.textContent = "";
    return true;
  }
}

phone.addEventListener("input", validatePhone);
phone.addEventListener("input", checkFormValidity);












const department = document.getElementById("department");
const deptError=document.getElementById("depterror");

function validateDepartment() {
  if (department.value === "") {
    deptError.textContent = "Please select your department.";
    return false;
  } else {
    deptError.textContent = "";
    return true;
  }
}
department.addEventListener("mouseover", validateDepartment);
department.addEventListener("change", checkFormValidity);













const eventRadios = document.querySelectorAll('input[name="event"]');
const eventError = document.getElementById("eventerror");

function validateEvent() {
  const eventChecked = document.querySelector('input[name="event"]:checked');
  if (!eventChecked) {
    eventError.textContent = "Please select an event type.";
    return false;
  } else {
    eventError.textContent = "";
    return true;
  }
}

// Add event listeners to all radio buttons
eventRadios.forEach(radio => {
  radio.addEventListener("change", () => {
    validateEvent();
    checkFormValidity();
  });
});


const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  if (!validateEvent()) {
    e.preventDefault();
  }
});
























const comments = document.getElementById("comments");
const characterleft = document.getElementById("characterleft");

characterleft.textContent = "100 characters left";

comments.addEventListener("input", () => {
  const maxLength = 100;
  const remaining = maxLength - comments.value.length;
  characterleft.textContent = `${remaining} characters left`;
  if (remaining <= 0) {
    comments.value = comments.value.substring(0, maxLength-1);
  }
});














const submitbtn = document.getElementById("submit");

function checkFormValidity() {
  const allValid =
    validateName() &&
    validateEmail() &&
    validatePhone() &&
    validateDepartment() &&
    validateEvent();

  if (allValid) {
    submitbtn.style.display = "block";

  } else {
    submitbtn.style.display = "none";
  }
}






submitbtn.addEventListener("click", (e) => {

  e.preventDefault(); 

  const userName = fullname.value.trim();

form.reset();
  alert(`Thank you, ${userName}! Your registration for TechFest 2025 has been successfully submitted. Now you will be redirected to the Event Page.`);

  setTimeout(() => {
    window.location.href = "event.html";
  }, 200);
});









