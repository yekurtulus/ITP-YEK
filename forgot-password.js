// ========================================
// FORGOT PASSWORD SYSTEM - STEP 12
// Complete Password Recovery Flow
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    let currentStep = 1;
    let verificationCode = '';
    let userEmail = '';

    // ========================================
    // UTILITY FUNCTIONS
    // ========================================

    function getUsers() {
        const usersJson = localStorage.getItem('users');
        return usersJson ? JSON.parse(usersJson) : [];
    }

    function saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    }

    function showMessage(targetId, message, type) {
        const messageDiv = document.getElementById(targetId);
        if (messageDiv) {
            messageDiv.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
        }
    }

    function clearMessage(targetId) {
        const messageDiv = document.getElementById(targetId);
        if (messageDiv) {
            messageDiv.innerHTML = '';
        }
    }

    function generateVerificationCode() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    function switchToStep(stepNumber) {
        // Hide all steps
        document.getElementById('step1').classList.remove('active');
        document.getElementById('step2').classList.remove('active');
        document.getElementById('step3').classList.remove('active');

        // Update indicators
        document.getElementById('stepInd1').classList.remove('active', 'completed');
        document.getElementById('stepInd2').classList.remove('active', 'completed');
        document.getElementById('stepInd3').classList.remove('active', 'completed');

        // Show current step
        if (stepNumber === 1) {
            document.getElementById('step1').classList.add('active');
            document.getElementById('stepInd1').classList.add('active');
        } else if (stepNumber === 2) {
            document.getElementById('step2').classList.add('active');
            document.getElementById('stepInd1').classList.add('completed');
            document.getElementById('stepInd2').classList.add('active');
        } else if (stepNumber === 3) {
            document.getElementById('step3').classList.add('active');
            document.getElementById('stepInd1').classList.add('completed');
            document.getElementById('stepInd2').classList.add('completed');
            document.getElementById('stepInd3').classList.add('active');
        }

        currentStep = stepNumber;
    }

    // ========================================
    // STEP 1: EMAIL VALIDATION
    // ========================================

    const emailForm = document.getElementById('emailForm');
    if (emailForm) {
        emailForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearMessage('step1Message');

            const email = document.getElementById('emailInput').value.trim();
            const users = getUsers();
            const userExists = users.find(u => u.email === email);

            if (!userExists) {
                showMessage('step1Message', 
                    '<i class="fas fa-times-circle mr-2"></i> Bu e-posta adresi sistemde kayıtlı değil!', 
                    'danger');
                return;
            }

            // Generate and store verification code
            verificationCode = generateVerificationCode();
            userEmail = email;

            // Store in sessionStorage (temporary)
            sessionStorage.setItem('resetEmail', email);
            sessionStorage.setItem('resetCode', verificationCode);
            sessionStorage.setItem('resetCodeExpiry', Date.now() + 15 * 60 * 1000); // 15 min

            // SIMULATION: In real app, send email here
            console.log(`%c🔐 DOĞRULAMA KODU: ${verificationCode}`, 'color: green; font-size: 20px; font-weight: bold;');
            console.log(`📧 E-posta: ${email}`);

            // Update UI
            document.getElementById('sentEmail').textContent = email;
            showMessage('step1Message', 
                `<i class="fas fa-check-circle mr-2"></i> Doğrulama kodu gönderildi! <strong>Konsola bakın: ${verificationCode}</strong>`, 
                'success');

            setTimeout(() => {
                switchToStep(2);
            }, 2000);
        });
    }

    // ========================================
    // STEP 2: VERIFICATION CODE
    // ========================================

    const verificationForm = document.getElementById('verificationForm');
    if (verificationForm) {
        verificationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearMessage('step2Message');

            const enteredCode = document.getElementById('codeInput').value.trim();
            const savedCode = sessionStorage.getItem('resetCode');
            const expiry = parseInt(sessionStorage.getItem('resetCodeExpiry'));

            // Check expiry
            if (Date.now() > expiry) {
                showMessage('step2Message', 
                    '<i class="fas fa-times-circle mr-2"></i> Doğrulama kodunun süresi doldu! Lütfen tekrar kod alın.', 
                    'danger');
                return;
            }

            // Check code match
            if (enteredCode !== savedCode) {
                showMessage('step2Message', 
                    '<i class="fas fa-times-circle mr-2"></i> Hatalı doğrulama kodu! Lütfen tekrar deneyin.', 
                    'danger');
                return;
            }

            // Success
            showMessage('step2Message', 
                '<i class="fas fa-check-circle mr-2"></i> Kod doğrulandı! Yeni şifre ekranına yönlendiriliyorsunuz...', 
                'success');

            setTimeout(() => {
                switchToStep(3);
            }, 1500);
        });
    }

    // Resend Code Button
    const resendCodeBtn = document.getElementById('resendCode');
    if (resendCodeBtn) {
        resendCodeBtn.addEventListener('click', () => {
            clearMessage('step2Message');

            // Generate new code
            verificationCode = generateVerificationCode();
            sessionStorage.setItem('resetCode', verificationCode);
            sessionStorage.setItem('resetCodeExpiry', Date.now() + 15 * 60 * 1000);

            console.log(`%c🔐 YENİ DOĞRULAMA KODU: ${verificationCode}`, 'color: blue; font-size: 20px; font-weight: bold;');

            showMessage('step2Message', 
                `<i class="fas fa-check-circle mr-2"></i> Yeni kod gönderildi! <strong>Konsola bakın: ${verificationCode}</strong>`, 
                'info');
        });
    }

    // ========================================
    // STEP 3: NEW PASSWORD
    // ========================================

    const newPasswordForm = document.getElementById('newPasswordForm');
    if (newPasswordForm) {
        newPasswordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearMessage('step3Message');

            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const email = sessionStorage.getItem('resetEmail');

            // Validation
            if (newPassword.length < 6) {
                showMessage('step3Message', 
                    '<i class="fas fa-times-circle mr-2"></i> Şifre en az 6 karakter olmalıdır!', 
                    'danger');
                return;
            }

            if (newPassword !== confirmPassword) {
                showMessage('step3Message', 
                    '<i class="fas fa-times-circle mr-2"></i> Şifreler eşleşmiyor!', 
                    'danger');
                return;
            }

            // Update password in localStorage
            let users = getUsers();
            const userIndex = users.findIndex(u => u.email === email);

            if (userIndex !== -1) {
                users[userIndex].password = newPassword;
                saveUsers(users);

                // Clear session data
                sessionStorage.removeItem('resetEmail');
                sessionStorage.removeItem('resetCode');
                sessionStorage.removeItem('resetCodeExpiry');

                showMessage('step3Message', 
                    '<i class="fas fa-check-circle mr-2"></i> Şifreniz başarıyla güncellendi! Giriş sayfasına yönlendiriliyorsunuz...', 
                    'success');

                // Log password recovery
                console.log(`%c✅ ŞİFRE SIFIRLAMA BAŞARILI`, 'color: green; font-size: 16px; font-weight: bold;');
                console.log(`📧 E-posta: ${email}`);
                console.log(`🔐 Yeni Şifre: ${newPassword}`);

                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2500);
            } else {
                showMessage('step3Message', 
                    '<i class="fas fa-times-circle mr-2"></i> Bir hata oluştu. Lütfen baştan başlayın.', 
                    'danger');
            }
        });
    }

    // ========================================
    // AUTO-FILL CODE INPUT (only numbers)
    // ========================================
    const codeInput = document.getElementById('codeInput');
    if (codeInput) {
        codeInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }
});