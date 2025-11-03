// script.js
// Human Verification Form Validation

const form = document.getElementById('humanForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');

// Error display elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const successMsg = document.getElementById('successMsg');

// Helper function to show errors
function showError(input, errorElem, message) {
    input.classList.add('is-invalid');
    errorElem.textContent = message;
}

// Helper function to clear errors
function clearError(input, errorElem) {
    input.classList.remove('is-invalid');
    errorElem.textContent = '';
}

// Name validation: length >= 5, only alphabets/spaces
function validateName() {
    const name = fullName.value.trim();
    if (name.length < 5) {
        showError(fullName, nameError, "Name must be at least 5 characters");
        return false;
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        showError(fullName, nameError, "Name must contain only letters & spaces");
        return false;
    }
    clearError(fullName, nameError);
    return true;
}

// Email validation: must contain '@'
function validateEmail() {
    const value = email.value.trim();
    if (!value.includes("@")) {
        showError(email, emailError, "Enter correct email");
        return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        showError(email, emailError, "Enter valid email ID");
        return false;
    }
    clearError(email, emailError);
    return true;
}

// Phone number validation
function validatePhone() {
    const value = phone.value.trim();
    if (value === "123456789") {
        showError(phone, phoneError, "Phone number cannot be 123456789");
        return false;
    }
    if (!/^\d{10}$/.test(value)) {
        showError(phone, phoneError, "Enter a valid 10-digit Phone Number");
        return false;
    }
    clearError(phone, phoneError);
    return true;
}

// Password validation
function validatePassword() {
    const pwd = password.value;
    const name = fullName.value.trim().toLowerCase();
    if (pwd.toLowerCase() === "password" || pwd.toLowerCase() === name) {
        showError(password, passwordError, "Password cannot be 'password' or your name");
        return false;
    }
    if (pwd.length < 8) {
        showError(password, passwordError, "Password must be at least 8 characters");
        return false;
    }
    if (!/[0-9]/.test(pwd) || !/[A-Z]/.test(pwd)) {
        showError(password, passwordError, "Password needs at least 1 number and 1 uppercase letter");
        return false;
    }
    clearError(password, passwordError);
    return true;
}

// Confirm Password validation
function validateConfirmPassword() {
    if (confirmPassword.value !== password.value) {
        showError(confirmPassword, confirmPasswordError, "Passwords do not match");
        return false;
    }
    clearError(confirmPassword, confirmPasswordError);
    return true;
}

// Event listeners for live validation (onChange)
fullName.addEventListener('change', validateName);
email.addEventListener('change', validateEmail);
phone.addEventListener('change', validatePhone);
password.addEventListener('change', validatePassword);
confirmPassword.addEventListener('change', validateConfirmPassword);

// Submit handler - runs all checks
form.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent default submit
    let valid =
        validateName() &
        validateEmail() &
        validatePhone() &
        validatePassword() &
        validateConfirmPassword();
    if (valid) {
        form.classList.add('d-none');
        successMsg.classList.remove('d-none');
    }

});
