// GlobeMates Login Page JavaScript

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeLoginPage();
});

// Initialize login page functionality
function initializeLoginPage() {
    initializeModalNavigation();
    initializeFormHandlers();
    initializePasswordToggle();
    initializeFormValidation();
    initializeDarkMode();
}

// Modal Navigation
function initializeModalNavigation() {
    const loginModal = document.getElementById('login-modal');
    const emailFormModal = document.getElementById('email-form-modal');
    const signupFormModal = document.getElementById('signup-form-modal');
    
    // Close buttons → redirect to home
    document.getElementById('close-login').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = 'index.html';
    });
    document.getElementById('close-email-form').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = 'index.html';
    });
    document.getElementById('close-signup-form').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = 'index.html';
    });
    
    // Back buttons
    document.getElementById('back-to-login').addEventListener('click', () => showLoginModal());
    document.getElementById('back-to-login-from-signup').addEventListener('click', () => showLoginModal());
    
    // Navigation between pages/modals (guard missing elements)
    const emailLoginBtn = document.getElementById('email-login');
    if (emailLoginBtn) emailLoginBtn.addEventListener('click', () => showEmailForm());

    const showSignupLink = document.getElementById('show-signup');
    if (showSignupLink) showSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'signup.html';
    });

    const showSignupFormLink = document.getElementById('show-signup-form');
    if (showSignupFormLink) showSignupFormLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'signup.html';
    });

    const showLoginFormLink = document.getElementById('show-login-form');
    if (showLoginFormLink) showLoginFormLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'login.html';
    });
    
    // Disable backdrop click-to-close to prevent accidental dismissal
    // If you want to re-enable later, restore the listener below:
    // [loginModal, emailFormModal, signupFormModal].forEach(modal => {
    //     modal.addEventListener('click', (e) => {
    //         if (e.target === modal) {
    //             hideAllModals();
    //         }
    //     });
    // });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideAllModals();
        }
    });
}

// Show login modal
function showLoginModal() {
    hideAllModals();
    document.getElementById('login-modal').classList.remove('hidden');
}

// Show email form modal
function showEmailForm() {
    hideAllModals();
    document.getElementById('email-form-modal').classList.remove('hidden');
}

// Show signup form modal
function showSignupForm() {
    hideAllModals();
    document.getElementById('signup-form-modal').classList.remove('hidden');
}

// Hide all modals
function hideAllModals() {
    document.getElementById('login-modal').classList.add('hidden');
    document.getElementById('email-form-modal').classList.add('hidden');
    document.getElementById('signup-form-modal').classList.add('hidden');
}

// Form Handlers
function initializeFormHandlers() {
    // Email login form
    document.getElementById('email-login-form').addEventListener('submit', handleEmailLogin);
    
    // Signup form
    document.getElementById('signup-form').addEventListener('submit', handleSignup);
    
    // Google login
    document.getElementById('google-login').addEventListener('click', handleGoogleLogin);
}

// Handle email login
async function handleEmailLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const rememberMe = formData.get('remember-me');
    
    // Validate form
    if (!validateEmailForm(email, password)) {
        return;
    }
    
    // Show loading state
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Signing in...';
    submitButton.disabled = true;
    
    try {
        // Call backend API
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Store token and user data
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            showSuccessMessage('Welcome back! Redirecting...');
            
            // Redirect after success
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showFieldError(document.getElementById('email'), data.message || 'Login failed');
        }
    } catch (error) {
        console.error('Login error:', error);
        showFieldError(document.getElementById('email'), 'Network error. Please try again.');
    } finally {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}

// Handle signup
async function handleSignup(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const agreeTerms = formData.get('agree-terms');
    
    // Validate form
    if (!validateSignupForm(firstName, lastName, email, password, confirmPassword, agreeTerms)) {
        return;
    }
    
    // Show loading state
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Creating account...';
    submitButton.disabled = true;
    
    try {
        // Call backend API
        const response = await fetch('http://localhost:5000/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                name: `${firstName} ${lastName}`.trim(),
                email, 
                password 
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Store token and user data
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            showSuccessMessage('Account created successfully! Welcome to Glovaas!');
            
            // Redirect after success
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        } else {
            showFieldError(document.getElementById('signup-email'), data.message || 'Signup failed');
        }
    } catch (error) {
        console.error('Signup error:', error);
        showFieldError(document.getElementById('signup-email'), 'Network error. Please try again.');
    } finally {
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}

// Handle Google login
function handleGoogleLogin() {
    console.log('Google login initiated');
    
    // Show loading state
    const button = document.getElementById('google-login');
    const originalText = button.textContent;
    button.textContent = 'Connecting...';
    button.disabled = true;
    
    // Simulate Google OAuth
    setTimeout(() => {
        console.log('Google login successful');
        showSuccessMessage('Welcome! Redirecting...');
        
        // Reset button
        button.textContent = originalText;
        button.disabled = false;
        
        // Redirect after success (simulate)
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
    }, 1000);
}

// Password Toggle
function initializePasswordToggle() {
    // Login password toggle
    document.getElementById('toggle-password').addEventListener('click', function() {
        togglePasswordVisibility('password', this);
    });
    
    // Signup password toggle
    document.getElementById('toggle-signup-password').addEventListener('click', function() {
        togglePasswordVisibility('signup-password', this);
    });
}

// Toggle password visibility
function togglePasswordVisibility(inputId, button) {
    const input = document.getElementById(inputId);
    const icon = button.querySelector('.material-symbols-outlined');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = 'visibility_off';
    } else {
        input.type = 'password';
        icon.textContent = 'visibility';
    }
}

// Form Validation
function initializeFormValidation() {
    // Real-time email validation
    document.getElementById('email').addEventListener('blur', function() {
        validateEmailField(this);
    });
    
    document.getElementById('signup-email').addEventListener('blur', function() {
        validateEmailField(this);
    });
    
    // Real-time password validation
    document.getElementById('signup-password').addEventListener('input', function() {
        validatePasswordField(this);
    });
    
    // Confirm password validation
    document.getElementById('confirm-password').addEventListener('input', function() {
        validateConfirmPassword();
    });
}

// Validate email field
function validateEmailField(input) {
    const email = input.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    
    if (email && !isValid) {
        showFieldError(input, 'Please enter a valid email address');
        return false;
    } else {
        clearFieldError(input);
        return true;
    }
}

// Validate password field
function validatePasswordField(input) {
    const password = input.value;
    const isValid = password.length >= 8;
    
    if (password && !isValid) {
        showFieldError(input, 'Password must be at least 8 characters');
        return false;
    } else {
        clearFieldError(input);
        return true;
    }
}

// Validate confirm password
function validateConfirmPassword() {
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const confirmInput = document.getElementById('confirm-password');
    
    if (confirmPassword && password !== confirmPassword) {
        showFieldError(confirmInput, 'Passwords do not match');
        return false;
    } else {
        clearFieldError(confirmInput);
        return true;
    }
}

// Validate email login form
function validateEmailForm(email, password) {
    let isValid = true;
    
    if (!email.trim()) {
        showFieldError(document.getElementById('email'), 'Email is required');
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFieldError(document.getElementById('email'), 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!password) {
        showFieldError(document.getElementById('password'), 'Password is required');
        isValid = false;
    }
    
    return isValid;
}

// Validate signup form
function validateSignupForm(firstName, lastName, email, password, confirmPassword, agreeTerms) {
    let isValid = true;
    
    if (!firstName.trim()) {
        showFieldError(document.getElementById('first-name'), 'First name is required');
        isValid = false;
    }
    
    if (!lastName.trim()) {
        showFieldError(document.getElementById('last-name'), 'Last name is required');
        isValid = false;
    }
    
    if (!email.trim()) {
        showFieldError(document.getElementById('signup-email'), 'Email is required');
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFieldError(document.getElementById('signup-email'), 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!password) {
        showFieldError(document.getElementById('signup-password'), 'Password is required');
        isValid = false;
    } else if (password.length < 8) {
        showFieldError(document.getElementById('signup-password'), 'Password must be at least 8 characters');
        isValid = false;
    }
    
    if (!confirmPassword) {
        showFieldError(document.getElementById('confirm-password'), 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showFieldError(document.getElementById('confirm-password'), 'Passwords do not match');
        isValid = false;
    }
    
    if (!agreeTerms) {
        showFieldError(document.getElementById('agree-terms'), 'You must agree to the terms and conditions');
        isValid = false;
    }
    
    return isValid;
}

// Show field error
function showFieldError(input, message) {
    clearFieldError(input);
    
    input.classList.add('border-red-500', 'focus:border-red-500', 'focus:ring-red-500/50');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message text-red-500 text-sm mt-1';
    errorDiv.textContent = message;
    
    input.parentNode.appendChild(errorDiv);
}

// Clear field error
function clearFieldError(input) {
    input.classList.remove('border-red-500', 'focus:border-red-500', 'focus:ring-red-500/50');
    
    const errorMessage = input.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// Show success message
function showSuccessMessage(message) {
    // Create success notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-y-[-100px]';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-y-[-100px]');
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.classList.add('translate-y-[-100px]');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Initialize dark mode (reuse from main.js)
function initializeDarkMode() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;
    
    if (!darkModeToggle) return;
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        body.classList.add('dark');
        updateDarkModeIcon(true);
    }
    
    // Toggle dark mode
    darkModeToggle.addEventListener('click', function(e) {
        // Prevent click from affecting modal/backdrop listeners
        e.stopPropagation();
        body.classList.toggle('dark');
        const isDark = body.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateDarkModeIcon(isDark);
    });
}

// Update dark mode icon
function updateDarkModeIcon(isDark) {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (!darkModeToggle) return;
    
    const icon = darkModeToggle.querySelector('.material-symbols-outlined');
    icon.textContent = isDark ? 'light_mode' : 'dark_mode';
}

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeLoginPage,
        validateEmailForm,
        validateSignupForm,
        showSuccessMessage
    };
}
