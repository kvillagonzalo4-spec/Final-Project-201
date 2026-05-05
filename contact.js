// ===========================
// CONTACT — contact.js
// Handles: form validation before sending
// ===========================

const sendBtn      = document.getElementById('sendBtn');
const nameInput    = document.getElementById('name');
const emailInput   = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMsg   = document.getElementById('form-success');
const errorMsg     = document.getElementById('form-error');

sendBtn.addEventListener('click', validateForm);

function validateForm() {
  // Clear previous states
  clearErrors();
  hideMessages();

  const name    = nameInput.value.trim();
  const email   = emailInput.value.trim();
  const message = messageInput.value.trim();

  let hasError = false;

  // Check: name not empty
  if (name === '') {
    markError(nameInput);
    hasError = true;
  }

  // Check: email not empty and valid format
  if (email === '' || !isValidEmail(email)) {
    markError(emailInput);
    hasError = true;
  }

  // Check: message not empty
  if (message === '') {
    markError(messageInput);
    hasError = true;
  }

  if (hasError) {
    // Show error message
    errorMsg.classList.remove('hidden');
    return;
  }

  // All good — show success message and reset form
  successMsg.classList.remove('hidden');
  nameInput.value    = '';
  emailInput.value   = '';
  messageInput.value = '';

  // Hide success message after 4 seconds
  setTimeout(() => {
    successMsg.classList.add('hidden');
  }, 4000);
}

// Checks if email format is valid
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Adds red border to invalid input
function markError(inputEl) {
  inputEl.classList.add('error');
}

// Removes red borders from all inputs
function clearErrors() {
  [nameInput, emailInput, messageInput].forEach(input => {
    input.classList.remove('error');
  });
}

// Hides success/error messages
function hideMessages() {
  successMsg.classList.add('hidden');
  errorMsg.classList.add('hidden');
}

// Remove error styling as user types
[nameInput, emailInput, messageInput].forEach(input => {
  input.addEventListener('input', () => {
    input.classList.remove('error');
    errorMsg.classList.add('hidden');
  });
});