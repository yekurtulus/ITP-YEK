// ========================================
// FIXED AUTHENTICATION SYSTEM
// Admin Account Auto-Creation + Proper Redirects
// NO EMAIL FUNCTIONALITY
// ========================================

/**
 * Gets users from localStorage
 * @returns {Array} Array of user objects
 */
function getUsers() {
    const usersJson = localStorage.getItem('users');
    return usersJson ? JSON.parse(usersJson) : [];
}

/**
 * Saves users to localStorage
 * @param {Array} users - Array of user objects
 */
function saveUsers(users) {
    try {
        localStorage.setItem('users', JSON.stringify(users));
        console.log("✅ Users saved to localStorage");
    } catch (e) {
        console.error("❌ Error saving to localStorage:", e);
    }
}

/**
 * Creates admin account if it doesn't exist
 */
function initializeAdminAccount() {
    let users = getUsers();
    
    // Check if admin already exists
    const adminExists = users.some(u => u.email === 'admin@adalet.com');
    
    if (!adminExists) {
        const adminUser = {
            name: 'Admin',
            email: 'admin@adalet.com',
            password: 'Admin123!',
            role: 'admin',
            phone: '+90 555 123 45 67',
            address: 'ADALET Hukuk Bürosu',
            emailVerified: true,
            twoFactorEnabled: false
        };
        
        users.push(adminUser);
        saveUsers(users);
        console.log("✅ Admin account created: admin@adalet.com / Admin123!");
    } else {
        console.log("ℹ️ Admin account already exists");
    }
}

/**
 * Shows message to user
 * @param {string} elementId - ID of message element
 * @param {string} text - Message text
 * @param {string} type - Bootstrap alert type
 */
function showMessage(elementId, text, type) {
    const messageElement = document.getElementById(elementId);
    if (messageElement) {
        messageElement.className = `mt-3 text-center alert alert-${type}`;
        messageElement.innerHTML = text;
        messageElement.style.display = 'block';
    }
}

// ========================================
// INITIALIZE ON PAGE LOAD
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    
    // CRITICAL: Create admin account on first load
    initializeAdminAccount();

    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');

    console.log("🔍 Forms detected:", {
        register: !!registerForm,
        login: !!loginForm
    });

    // ========================================
    // REGISTRATION HANDLER
    // ========================================
    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();

            try {
                const name = document.getElementById('regName').value.trim();
                const email = document.getElementById('regEmail').value.trim();
                const password = document.getElementById('regPassword').value;
                const confirmPassword = document.getElementById('regConfirmPassword').value;

                console.log("📝 Registration attempt:", { name, email });

                // Validation
                if (password !== confirmPassword) {
                    showMessage('registerMessage', '❌ Şifreler eşleşmiyor!', 'danger');
                    return;
                }

                if (!name || !email || !password) {
                    showMessage('registerMessage', '❌ Lütfen tüm alanları doldurun.', 'danger');
                    return;
                }

                if (password.length < 6) {
                    showMessage('registerMessage', '❌ Şifre en az 6 karakter olmalıdır.', 'danger');
                    return;
                }

                let users = getUsers();

                // Check if email already exists
                if (users.some(user => user.email === email)) {
                    showMessage('registerMessage', '❌ Bu e-posta adresi zaten kayıtlı.', 'danger');
                    return;
                }

                // Create new user
                const newUser = {
                    name: name,
                    email: email,
                    password: password,
                    role: 'user', // Regular user by default
                    phone: '',
                    address: '',
                    emailVerified: false, // Changed to false - no email verification
                    twoFactorEnabled: false
                };

                users.push(newUser);
                saveUsers(users);

                // Auto-login after registration
                sessionStorage.setItem('loggedInUser', JSON.stringify(newUser));

                showMessage('registerMessage', '✅ Kayıt Başarılı! Yönlendiriliyorsunuz...', 'success');

                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);

            } catch (error) {
                showMessage('registerMessage', '❌ Bir hata oluştu. Lütfen tekrar deneyin.', 'danger');
                console.error("Registration error:", error);
            }
        });
    }

    // ========================================
    // LOGIN HANDLER WITH ADMIN REDIRECT
    // ========================================
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;

            console.log("🔐 Login attempt:", email);

            if (!email || !password) {
                showMessage('loginMessage', '❌ Lütfen e-posta ve şifrenizi girin.', 'danger');
                return;
            }

            let users = getUsers();
            
            // If no users exist, create admin
            if (users.length === 0) {
                initializeAdminAccount();
                users = getUsers();
            }

            // Find user
            const foundUser = users.find(user => user.email === email && user.password === password);

            if (foundUser) {
                console.log("✅ Login successful:", foundUser.email, "Role:", foundUser.role);

                // Remember Me functionality
                const rememberMe = document.getElementById('rememberMe');
                if (rememberMe && rememberMe.checked) {
                    localStorage.setItem('rememberedEmail', email);
                } else {
                    localStorage.removeItem('rememberedEmail');
                }

                // Save to session
                sessionStorage.setItem('loggedInUser', JSON.stringify(foundUser));

                // Redirect based on role
                if (foundUser.role === 'admin') {
                    showMessage('loginMessage', '✅ Admin Girişi Başarılı! Yönlendiriliyorsunuz...', 'success');
                    setTimeout(() => {
                        window.location.href = 'admin-dashboard.html';
                    }, 1500);
                } else {
                    showMessage('loginMessage', '✅ Giriş Başarılı! Yönlendiriliyorsunuz...', 'success');
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 1500);
                }
            } else {
                showMessage('loginMessage', '❌ Hatalı e-posta veya şifre!', 'danger');
                console.log("❌ Login failed for:", email);
            }
        });
    }

    // Load remembered email if exists
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail && document.getElementById('loginEmail')) {
        document.getElementById('loginEmail').value = rememberedEmail;
        const rememberCheckbox = document.getElementById('rememberMe');
        if (rememberCheckbox) {
            rememberCheckbox.checked = true;
        }
    }
});

// ========================================
// GLOBAL LOGOUT FUNCTION
// ========================================
window.logout = function() {
    sessionStorage.removeItem('loggedInUser');
    console.log("🚪 User logged out");
    window.location.href = 'login.html';
};

// ========================================
// AUTO-INITIALIZE ADMIN ON FIRST PAGE LOAD
// ========================================
initializeAdminAccount();