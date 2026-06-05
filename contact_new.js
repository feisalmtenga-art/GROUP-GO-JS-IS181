// HELPER: Show or clear error message under a field
function showError(fieldId, message) {
  var errorEl = document.getElementById(fieldId + '-error');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
  }
  var field = document.getElementById(fieldId);
  if (field) {
    field.style.borderColor = '#e74c3c'; 
  }
}

function clearError(fieldId) {
  var errorEl = document.getElementById(fieldId + '-error');
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
  }
  var field = document.getElementById(fieldId);
  if (field) {
    field.style.borderColor = ''; 
  }
}

// EMAIL VALIDATION using Regular Expression
function validateEmail(email) {
  var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// MAIN FORM VALIDATION FUNCTION

function validateContactForm() {
  var isValid = true;
  var name    = document.getElementById('contact-name');
  var email   = document.getElementById('contact-email');
  var phone   = document.getElementById('contact-phone');
  var subject = document.getElementById('contact-subject');
  var message = document.getElementById('contact-message');

  clearError('contact-name');
  if (!name || name.value.trim() === '') {
    showError('contact-name', 'Full name is required.');
    isValid = false;
  }

  clearError('contact-email');
  if (!email || email.value.trim() === '') {
    showError('contact-email', 'Email address is required.');
    isValid = false;
  } else if (!validateEmail(email.value.trim())) {
    showError('contact-email', 'Please enter a valid email address (e.g. name@example.com).');
    isValid = false;
  }

  clearError('contact-phone');
  if (phone && phone.value.trim() !== '') {
    var phoneDigits = phone.value.trim().replace(/[\s\-\+()]/g, '');
    if (!/^\d{7,15}$/.test(phoneDigits)) {
      showError('contact-phone', 'Enter a valid phone number (7-15 digits).');
      isValid = false;
    }
  }

  clearError('contact-subject');
  if (!subject || subject.value.trim() === '') {
    showError('contact-subject', 'Subject is required.');
    isValid = false;
  }


  clearError('contact-message');
  if (!message || message.value.trim() === '') {
    showError('contact-message', 'Message cannot be empty.');
    isValid = false;
  } else if (message.value.trim().length < 10) {
    showError('contact-message', 'Message must be at least 10 characters long.');
    isValid = false;
  }

  
  if (isValid) {
    var successEl = document.getElementById('form-success');
    if (successEl) {
      successEl.style.display = 'block';
      successEl.textContent = 'Thank you! Your message has been sent successfully.';
    }
 
    var form = document.getElementById('contact-form');
    if (form) {
      setTimeout(function () {
        form.reset();
        if (successEl) successEl.style.display = 'none';
      }, 3000);
    }
  }

  return isValid; 
}
// LIVE VALIDATION — clear errors as user types

var fields = ['contact-name', 'contact-email', 'contact-phone', 'contact-subject', 'contact-message'];

fields.forEach(function (fieldId) {
  var el = document.getElementById(fieldId);
  if (el) {
    el.addEventListener('input', function () {
      clearError(fieldId);
    });
  }
});
