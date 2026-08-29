// Login Form 
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginform');
    const submitBtn = document.getElementById('submitBtn');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    console.log('Form elements:', {loginForm, submitBtn, usernameInput, passwordInput});

    // Prevent default form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    // Add click listener to submit button as backup
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    // Add enter key support
    if (passwordInput) {
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleLogin();
            }
        });
    }

    // Handle login
    function handleLogin() {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        // Validation
        if (!username) {
            showAlert('Username tidak boleh kosong!', 'warning');
            usernameInput.focus();
            return;
        }

        if (!password) {
            showAlert('Password tidak boleh kosong!', 'warning');
            passwordInput.focus();
            return;
        }

        if (password.length < 6) {
            showAlert('Password minimal 6 karakter!', 'warning');
            return;
        }

        // Button loading state
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Proses...';
        }

        // Simulate API call
        setTimeout(function() {
            try {
                console.log('Login process started...');
                
                // Save username to localStorage
                localStorage.setItem('userName', username);
                localStorage.setItem('userToken', 'token_' + Date.now());
                localStorage.setItem('loginTime', new Date().toISOString());
                console.log('User data saved to localStorage');
                
                showAlert('Login berhasil untuk: ' + username, 'success');
                
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span>Sign In</span><i class="fas fa-arrow-right"></i>';
                }

                // Reset form
                loginForm.reset();
                console.log('Form reset done');

                // Redirect to dashboard after 2 seconds
                setTimeout(function() {
                    console.log('Attempting redirect to dashboard.html');
                    console.log('Current location:', window.location.href);
                    
                    // Try simple direct navigation first
                    try {
                        window.location.replace('./dashboard.html');
                    } catch(e) {
                        console.error('Redirect error:', e);
                        window.location.href = './dashboard.html';
                    }
                }, 2000);
            } catch(error) {
                console.error('Login error:', error);
                showAlert('Terjadi error: ' + error.message, 'warning');
                
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span>Sign In</span><i class="fas fa-arrow-right"></i>';
                }
            }
        }, 1500);
    }

    // Social login buttons
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const provider = this.className.match(/google|facebook|github/)[0];
            showAlert('Login dengan ' + provider.toUpperCase() + ' sedang dikembangkan!', 'info');
        });
    });

    // Show alert notification
    function showAlert(message, type = 'info') {
        // Remove existing alert if any
        const existingAlert = document.querySelector('.alert-notification');
        if (existingAlert) {
            existingAlert.remove();
        }

        // Create alert element
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert-notification alert-${type}`;
        alertDiv.innerHTML = `
            <div class="alert-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        document.body.appendChild(alertDiv);

        // Auto remove after 3 seconds
        setTimeout(function() {
            alertDiv.classList.add('fade-out');
            setTimeout(() => alertDiv.remove(), 300);
        }, 3000);
    }

    // Add CSS for alert notifications
    if (!document.querySelector('style[data-alerts]')) {
        const style = document.createElement('style');
        style.setAttribute('data-alerts', 'true');
        style.textContent = `
            .alert-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 8px;
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.2);
                z-index: 1000;
                animation: slideInRight 0.3s ease-out;
                max-width: 300px;
            }

            .alert-notification.alert-success {
                background: rgba(76, 175, 80, 0.2);
                color: #4CAF50;
                border-color: rgba(76, 175, 80, 0.3);
            }

            .alert-notification.alert-warning {
                background: rgba(255, 193, 7, 0.2);
                color: #FFC107;
                border-color: rgba(255, 193, 7, 0.3);
            }

            .alert-notification.alert-info {
                background: rgba(33, 150, 243, 0.2);
                color: #2196F3;
                border-color: rgba(33, 150, 243, 0.3);
            }

            .alert-content {
                display: flex;
                align-items: center;
                gap: 10px;
                font-size: 14px;
                font-weight: 500;
            }

            .alert-notification.fade-out {
                animation: slideOutRight 0.3s ease-out forwards;
            }

            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }

            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100px);
                }
            }

            .login-btn:disabled {
                opacity: 0.7;
                cursor: not-allowed;
            }
        `;
        document.head.appendChild(style);
    }

    // Register Form Handler
    const registerForm = document.getElementById('registerform');
    const registerBtn = document.getElementById('registerBtn');
    const toggleRegisterLink = document.getElementById('toggleRegister');
    const toggleLoginLink = document.getElementById('toggleLogin');

    // Toggle between login and register forms
    if (toggleRegisterLink) {
        toggleRegisterLink.addEventListener('click', function(e) {
            e.preventDefault();
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
            document.getElementById('loginHeader').style.display = 'none';
            document.getElementById('registerHeader').style.display = 'block';
        });
    }

    if (toggleLoginLink) {
        toggleLoginLink.addEventListener('click', function(e) {
            e.preventDefault();
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
            document.getElementById('registerHeader').style.display = 'none';
            document.getElementById('loginHeader').style.display = 'block';
        });
    }

    // Handle register form submission
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegister();
        });
    }

    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleRegister();
        });
    }

    // Handle register
    function handleRegister() {
        const name = document.getElementById('reg_name').value.trim();
        const email = document.getElementById('reg_email').value.trim();
        const username = document.getElementById('reg_username').value.trim();
        const password = document.getElementById('reg_password').value.trim();
        const confirmPassword = document.getElementById('reg_confirm_password').value.trim();

        // Validation
        if (!name) {
            showAlert('Nama lengkap tidak boleh kosong!', 'warning');
            return;
        }

        if (!email) {
            showAlert('Email tidak boleh kosong!', 'warning');
            return;
        }

        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showAlert('Format email tidak valid!', 'warning');
            return;
        }

        if (!username) {
            showAlert('Username tidak boleh kosong!', 'warning');
            return;
        }

        if (username.length < 3) {
            showAlert('Username minimal 3 karakter!', 'warning');
            return;
        }

        if (!password) {
            showAlert('Password tidak boleh kosong!', 'warning');
            return;
        }

        if (password.length < 6) {
            showAlert('Password minimal 6 karakter!', 'warning');
            return;
        }

        if (!confirmPassword) {
            showAlert('Konfirmasi password tidak boleh kosong!', 'warning');
            return;
        }

        if (password !== confirmPassword) {
            showAlert('Password dan konfirmasi password tidak cocok!', 'warning');
            return;
        }

        // Button loading state
        if (registerBtn) {
            registerBtn.disabled = true;
            registerBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mendaftar...';
        }

        // Simulate API call
        setTimeout(function() {
            showAlert('Akun berhasil dibuat untuk: ' + name + ' (' + username + ')', 'success');
            
            if (registerBtn) {
                registerBtn.disabled = false;
                registerBtn.innerHTML = '<span>Daftar Akun</span><i class="fas fa-user-plus"></i>';
            }

            // Reset form and switch back to login
            registerForm.reset();
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
            document.getElementById('registerHeader').style.display = 'none';
            document.getElementById('loginHeader').style.display = 'block';
        }, 1500);
    }
});

