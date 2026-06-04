// validation.js

// Timer for Resend button


var timeLeft = 10; // countdown from 10
var resendBtn = document.getElementById('resendBtn');

var countdown = setInterval(function() {
    timeLeft--;
    resendBtn.textContent = 'Resend Verification (' + timeLeft + 's)';

    if (timeLeft === 0) {
        clearInterval(countdown); 
        resendBtn.disabled = false; 
        resendBtn.textContent = 'Resend Verification Email';
    }
}, 1000);

// Form Validation

document.getElementById('signUpForm').addEventListener('submit', function(event) {

    // prevent page from reloading
    event.preventDefault();

    // get input values
    var username = document.getElementById('username')
    var email = document.getElementById('email')
    var password = document.getElementById('password')
    var terms = document.getElementById('terms')


    var usernameError = document.getElementById('usernameError');
    var emailError = document.getElementById('emailError');
    var passwordError = document.getElementById('passwordError');
    var termsError = document.getElementById('termsError');


    usernameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    termsError.textContent = '';

    // remove red borders
    username.classList.remove('error-border');
    email.classList.remove('error-border');
    password.classList.remove('error-border');

    var isValid = true;

    // username validation
    if(username.value.trim() === ''){
        usernameError.textContent = 'Username is required';
        username.classList.add('error-border');
        isValid = false;
    }

    // email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email.value.trim() === ''){
        emailError.textContent = 'Email address is required';
        email.classList.add('error-border');
        isValid = false;
    } else if (!emailRegex.test(email.value.trim())){
        emailError.textContent = 'Please enter a valid email address'
        email.classList.add('error-border');
        isValid = false
    }

    // password validation
    if(password.value.trim() === ''){
        passwordError.textContent = 'Password is required';
        password.classList.add('error-border');
        isValid = false;
    } else if (password.value.length < 8) {
        passwordError.textContent = 'Password must be at least 8 characters';
        password.classList.add('error-border');
        isValid = false;
    }

    // t&c checkbox
    if (!terms.checked) {
        termsError.textContent = 'You must agree to the terms and conditions';
        isValid = false;
    }

    // if everything is valid show success message
    if(isValid){
        var successMsg = document.getElementById('successMsg');
        successMsg.style.display = 'block';
        console.log('Form submitted successfully!');
    }

});
