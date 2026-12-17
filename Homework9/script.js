const contactForm = document.querySelector("#contactForm");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const messageInput = document.querySelector("#messageInput");

const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");
const successMsg = document.querySelector("#successMsg");

contactForm.addEventListener("submit", function (event) {
  //stop regular page reload so it can valitdate 
  event.preventDefault();

  // Clear any old error/success messages
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMsg.textContent = "";
  let isValid = true;
  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const messageValue = messageInput.value.trim();

  //name valid
  if (nameValue === "") {
    nameError.textContent = "Name cannot be blank.";
    isValid = false;
  } else if (!nameValue.includes(" ")) {
    nameError.textContent = "Please include first and last name.";
    isValid = false;
  }
  // valid email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailValue === "") {
    emailError.textContent = "Email cannot be blank.";
    isValid = false;
  } else if (!emailPattern.test(emailValue)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }



  //valid message
   if (messageValue === "") {
    messageError.textContent = "Message cannot be blank.";
    isValid = false;
  } else if (messageValue.length > 300) {
    messageError.textContent = "Message must be 300 characters or fewer (currently " + messageValue.length + ").";
    isValid = false;
  }

  if (isValid) {
    successMsg.textContent = "Form is valid! Your message is ready to send.";
    contactForm.reset();
  }
});
