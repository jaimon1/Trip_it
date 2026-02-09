(function () {
  const form = document.getElementById('login-form');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const emailError = document.getElementById('email-error');
  const passwordError = document.getElementById('password-error');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(el, message) {
    if (!el) return;
    el.textContent = message;
    el.style.display = message ? 'block' : 'none';
  }

  function setInputState(input, hasError) {
    if (!input) return;
    input.classList.toggle('input-error', !!hasError);
  }

  function validateEmail() {
    const value = (emailInput && emailInput.value) ? emailInput.value.trim() : '';
    if (!value) {
      showError(emailError, 'Email is required');
      setInputState(emailInput, true);
      return false;
    }
    if (!emailRegex.test(value)) {
      showError(emailError, 'Please enter a valid email address');
      setInputState(emailInput, true);
      return false;
    }
    showError(emailError, '');
    setInputState(emailInput, false);
    return true;
  }

  function validatePassword() {
    const value = passwordInput ? passwordInput.value : '';
    if (!value) {
      showError(passwordError, 'Password is required');
      setInputState(passwordInput, true);
      return false;
    }
    if (value.length < 6) {
      showError(passwordError, 'Password must be at least 6 characters');
      setInputState(passwordInput, true);
      return false;
    }
    showError(passwordError, '');
    setInputState(passwordInput, false);
    return true;
  }

  if (emailInput) {
    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', function () {
      if (emailError && emailError.textContent) {
        validateEmail();
      }
    });
  }

  if (passwordInput) {
    passwordInput.addEventListener('blur', validatePassword);
    passwordInput.addEventListener('input', function () {
      if (passwordError && passwordError.textContent) {
        validatePassword();
      }
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      const emailOk = validateEmail();
      const passwordOk = validatePassword();
      if (!emailOk || !passwordOk) {
        e.preventDefault();
      }
    });
  }

  // Show server-side errors on load
  if (emailError && emailError.getAttribute('data-server-error')) {
    const msg = emailError.getAttribute('data-server-error');
    if (msg) {
      emailError.textContent = msg;
      emailError.style.display = 'block';
    }
  }
  if (passwordError && passwordError.getAttribute('data-server-error')) {
    const msg = passwordError.getAttribute('data-server-error');
    if (msg) {
      passwordError.textContent = msg;
      passwordError.style.display = 'block';
    }
  }

  // Password visibility toggle
  const togglePasswordBtn = document.querySelector('.toggle-password');
  if (togglePasswordBtn && passwordInput) {
    const svgShow = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    const svgHide = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
    togglePasswordBtn.addEventListener('click', function () {
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        this.setAttribute('aria-label', 'Hide password');
        this.innerHTML = svgHide;
      } else {
        passwordInput.type = 'password';
        this.setAttribute('aria-label', 'Show password');
        this.innerHTML = svgShow;
      }
    });
  }
})();
