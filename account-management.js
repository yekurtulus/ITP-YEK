// ========================================
// ACCOUNT MANAGEMENT SYSTEM - PHASE 1
// All 12 Core Operations Implementation
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const contentArea = document.getElementById('account-content-area');
    const sidebarButtons = document.querySelectorAll('#account-sidebar .list-group-item');
    const loggedInUserJson = sessionStorage.getItem('loggedInUser');

    // Security Check
    if (!loggedInUserJson) {
        contentArea.innerHTML = `
            <div class="alert alert-danger text-center">
                <i class="fas fa-exclamation-triangle fa-3x mb-3"></i>
                <h4>Yetkisiz Erişim</h4>
                <p>Bu sayfayı görüntülemek için giriş yapmalısınız.</p>
                <a href="login.html" class="btn btn-primary">Giriş Sayfasına Git</a>
            </div>`;
        return;
    }

    const user = JSON.parse(loggedInUserJson);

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

    function updateCurrentUser(updatedUser) {
        sessionStorage.setItem('loggedInUser', JSON.stringify(updatedUser));
        let users = getUsers();
        const index = users.findIndex(u => u.email === updatedUser.email);
        if (index !== -1) {
            users[index] = updatedUser;
            saveUsers(users);
        }
    }

    function showMessage(targetId, message, type) {
        const messageDiv = document.getElementById(targetId);
        if (messageDiv) {
            messageDiv.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
            setTimeout(() => messageDiv.innerHTML = '', 5000);
        }
    }

    function getAppointments(email) {
        const apps = localStorage.getItem('userAppointments');
        if (!apps) return [];
        const allAppointments = JSON.parse(apps);
        return allAppointments.filter(app => app.userId === email);
    }

    function getLoginHistory(email) {
        const history = localStorage.getItem('loginHistory');
        if (!history) return [];
        const allHistory = JSON.parse(history);
        return allHistory.filter(h => h.email === email);
    }

    function saveLoginHistory(email) {
        const history = getLoginHistory(email);
        history.push({
            email: email,
            date: new Date().toLocaleDateString('tr-TR'),
            time: new Date().toLocaleTimeString('tr-TR'),
            device: navigator.userAgent.substring(0, 50)
        });
        localStorage.setItem('loginHistory', JSON.stringify(history));
    }

    // ========================================
    // STEP 1: DASHBOARD
    // ========================================

    function loadDashboard() {
        const appointments = getAppointments(user.email);
        const loginHistory = getLoginHistory(user.email);
        const last2FA = user.twoFactorEnabled ? 'Aktif' : 'Pasif';
        
        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-tachometer-alt mr-2"></i> Dashboard</h2>
            
            <div class="row">
                <div class="col-md-4 mb-3">
                    <div class="card bg-primary text-white">
                        <div class="card-body">
                            <h5><i class="fas fa-calendar-check mr-2"></i> Randevular</h5>
                            <h2>${appointments.length}</h2>
                            <small>Toplam Randevu</small>
                        </div>
                    </div>
                </div>
                <div class="col-md-4 mb-3">
                    <div class="card bg-success text-white">
                        <div class="card-body">
                            <h5><i class="fas fa-history mr-2"></i> Giriş Sayısı</h5>
                            <h2>${loginHistory.length}</h2>
                            <small>Toplam Giriş</small>
                        </div>
                    </div>
                </div>
                <div class="col-md-4 mb-3">
                    <div class="card bg-info text-white">
                        <div class="card-body">
                            <h5><i class="fas fa-shield-alt mr-2"></i> 2FA Durumu</h5>
                            <h2>${last2FA}</h2>
                            <small>İki Faktörlü Doğrulama</small>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card mt-4">
                <div class="card-header bg-primary text-white">
                    <h5 class="mb-0"><i class="fas fa-user mr-2"></i> Hesap Bilgileri</h5>
                </div>
                <div class="card-body">
                    <p><strong>Ad Soyad:</strong> ${user.name || 'Belirtilmemiş'}</p>
                    <p><strong>E-posta:</strong> ${user.email}</p>
                    <p><strong>Telefon:</strong> ${user.phone || 'Belirtilmemiş'}</p>
                    <p><strong>E-posta Doğrulandı:</strong> ${user.emailVerified ? '<span class="badge badge-success">Evet</span>' : '<span class="badge badge-warning">Hayır</span>'}</p>
                </div>
            </div>
        `;
    }

    // ========================================
    // STEP 3: PROFILE UPDATE
    // ========================================

    function loadProfile() {
        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-user mr-2"></i> Profil Bilgileri</h2>
            
            <form id="profileUpdateForm">
                <div class="form-group">
                    <label><i class="fas fa-user mr-2"></i> Ad Soyad</label>
                    <input type="text" class="form-control" id="profileName" value="${user.name || ''}" required>
                </div>
                <div class="form-group">
                    <label><i class="fas fa-phone mr-2"></i> Telefon</label>
                    <input type="text" class="form-control" id="profilePhone" value="${user.phone || ''}" placeholder="+90 5XX XXX XX XX">
                </div>
                <div class="form-group">
                    <label><i class="fas fa-map-marker-alt mr-2"></i> Adres</label>
                    <textarea class="form-control" id="profileAddress" rows="3">${user.address || ''}</textarea>
                </div>
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-save mr-2"></i> Bilgileri Güncelle
                </button>
            </form>
            <div id="profileMessage" class="mt-3"></div>
        `;

        document.getElementById('profileUpdateForm').addEventListener('submit', (e) => {
            e.preventDefault();
            user.name = document.getElementById('profileName').value.trim();
            user.phone = document.getElementById('profilePhone').value.trim();
            user.address = document.getElementById('profileAddress').value.trim();
            updateCurrentUser(user);
            showMessage('profileMessage', '<i class="fas fa-check-circle mr-2"></i> Profil başarıyla güncellendi!', 'success');
        });
    }

    // ========================================
    // STEP 5: EMAIL VERIFICATION
    // ========================================

    function loadEmailVerification() {
        const isVerified = user.emailVerified || false;
        
        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-envelope mr-2"></i> E-posta Doğrulama</h2>
            
            <div class="alert ${isVerified ? 'alert-success' : 'alert-warning'}">
                <i class="fas ${isVerified ? 'fa-check-circle' : 'fa-exclamation-triangle'} mr-2"></i>
                ${isVerified ? 'E-posta adresiniz doğrulanmış.' : 'E-posta adresiniz henüz doğrulanmamış.'}
            </div>

            <div class="card">
                <div class="card-body">
                    <h5>E-posta Adresi</h5>
                    <p class="lead">${user.email}</p>
                    ${!isVerified ? `
                        <button id="sendVerificationBtn" class="btn btn-primary">
                            <i class="fas fa-paper-plane mr-2"></i> Doğrulama Kodu Gönder
                        </button>
                        <div id="verificationCodeArea" class="mt-3" style="display:none;">
                            <input type="text" class="form-control mb-2" id="verificationCode" placeholder="6 haneli kodu girin">
                            <button id="verifyCodeBtn" class="btn btn-success">
                                <i class="fas fa-check mr-2"></i> Kodu Doğrula
                            </button>
                        </div>
                    ` : ''}
                </div>
            </div>
            <div id="emailMessage" class="mt-3"></div>
        `;

        if (!isVerified) {
            document.getElementById('sendVerificationBtn').addEventListener('click', () => {
                const code = Math.floor(100000 + Math.random() * 900000);
                sessionStorage.setItem('verificationCode', code);
                document.getElementById('verificationCodeArea').style.display = 'block';
                showMessage('emailMessage', `Doğrulama kodu gönderildi: ${code} (Simülasyon)`, 'info');
            });

            setTimeout(() => {
                const verifyBtn = document.getElementById('verifyCodeBtn');
                if (verifyBtn) {
                    verifyBtn.addEventListener('click', () => {
                        const enteredCode = document.getElementById('verificationCode').value;
                        const savedCode = sessionStorage.getItem('verificationCode');
                        if (enteredCode === savedCode) {
                            user.emailVerified = true;
                            updateCurrentUser(user);
                            showMessage('emailMessage', '<i class="fas fa-check-circle mr-2"></i> E-posta başarıyla doğrulandı!', 'success');
                            setTimeout(() => loadEmailVerification(), 2000);
                        } else {
                            showMessage('emailMessage', '<i class="fas fa-times-circle mr-2"></i> Hatalı kod!', 'danger');
                        }
                    });
                }
            }, 100);
        }
    }

    // ========================================
    // STEP 4: CHANGE PASSWORD
    // ========================================

    function loadChangePassword() {
        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-lock mr-2"></i> Şifre Değiştir</h2>
            
            <div class="alert alert-info">
                <i class="fas fa-info-circle mr-2"></i> Güvenliğiniz için mevcut şifrenizi doğrulamanız gerekiyor.
            </div>

            <form id="changePasswordForm">
                <div class="form-group">
                    <label>Mevcut Şifre</label>
                    <input type="password" class="form-control" id="currentPassword" required>
                </div>
                <div class="form-group">
                    <label>Yeni Şifre</label>
                    <input type="password" class="form-control" id="newPassword" required>
                </div>
                <div class="form-group">
                    <label>Yeni Şifre Tekrar</label>
                    <input type="password" class="form-control" id="confirmPassword" required>
                </div>
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-key mr-2"></i> Şifreyi Güncelle
                </button>
            </form>
            <div id="passwordMessage" class="mt-3"></div>
        `;

        document.getElementById('changePasswordForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const current = document.getElementById('currentPassword').value;
            const newPass = document.getElementById('newPassword').value;
            const confirm = document.getElementById('confirmPassword').value;

            if (current !== user.password) {
                showMessage('passwordMessage', '<i class="fas fa-times-circle mr-2"></i> Mevcut şifre hatalı!', 'danger');
                return;
            }
            if (newPass !== confirm) {
                showMessage('passwordMessage', '<i class="fas fa-times-circle mr-2"></i> Yeni şifreler eşleşmiyor!', 'danger');
                return;
            }
            if (newPass.length < 6) {
                showMessage('passwordMessage', '<i class="fas fa-times-circle mr-2"></i> Şifre en az 6 karakter olmalı!', 'danger');
                return;
            }

            user.password = newPass;
            updateCurrentUser(user);
            showMessage('passwordMessage', '<i class="fas fa-check-circle mr-2"></i> Şifre başarıyla güncellendi!', 'success');
            document.getElementById('changePasswordForm').reset();
        });
    }

    // ========================================
    // STEP 6: TWO-FACTOR AUTHENTICATION
    // ========================================

    function load2FA() {
        const is2FAEnabled = user.twoFactorEnabled || false;
        
        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-shield-alt mr-2"></i> İki Faktörlü Doğrulama (2FA)</h2>
            
            <div class="alert ${is2FAEnabled ? 'alert-success' : 'alert-warning'}">
                <i class="fas ${is2FAEnabled ? 'fa-check-circle' : 'fa-exclamation-triangle'} mr-2"></i>
                İki faktörlü doğrulama şu anda <strong>${is2FAEnabled ? 'Aktif' : 'Pasif'}</strong>
            </div>

            <div class="card">
                <div class="card-body">
                    <h5>2FA Ayarları</h5>
                    <p>Hesabınıza ekstra güvenlik katmanı ekleyin.</p>
                    <div class="d-flex align-items-center">
                        <span class="mr-3">Durumu Değiştir:</span>
                        <label class="toggle-2fa mb-0">
                            <input type="checkbox" id="toggle2FA" ${is2FAEnabled ? 'checked' : ''}>
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                </div>
            </div>
            <div id="2faMessage" class="mt-3"></div>
        `;

        document.getElementById('toggle2FA').addEventListener('change', (e) => {
            user.twoFactorEnabled = e.target.checked;
            updateCurrentUser(user);
            showMessage('2faMessage', 
                `<i class="fas fa-check-circle mr-2"></i> 2FA ${e.target.checked ? 'Aktif' : 'Pasif'} edildi!`, 
                'success');
        });
    }

    // ========================================
    // STEP 7: DOWNLOAD PERSONAL DATA
    // ========================================

    function loadPersonalData() {
        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-download mr-2"></i> Kişisel Verilerim</h2>
            
            <div class="alert alert-info">
                <i class="fas fa-info-circle mr-2"></i> Tüm kişisel verilerinizi JSON formatında indirebilirsiniz.
            </div>

            <div class="card">
                <div class="card-body">
                    <h5>Veri İndirme</h5>
                    <p>Hesabınıza ait tüm verileri içeren dosyayı indirin.</p>
                    <button id="downloadDataBtn" class="btn btn-success">
                        <i class="fas fa-download mr-2"></i> Verilerimi İndir (JSON)
                    </button>
                </div>
            </div>
            <div id="dataMessage" class="mt-3"></div>
        `;

        document.getElementById('downloadDataBtn').addEventListener('click', () => {
            const userData = {
                profile: user,
                appointments: getAppointments(user.email),
                loginHistory: getLoginHistory(user.email),
                exportDate: new Date().toISOString()
            };

            const dataStr = JSON.stringify(userData, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${user.email}_kisisel_veriler.json`;
            link.click();
            URL.revokeObjectURL(url);

            showMessage('dataMessage', '<i class="fas fa-check-circle mr-2"></i> Verileriniz başarıyla indirildi!', 'success');
        });
    }

    // ========================================
    // STEP 8: DELETE/CLOSE ACCOUNT
    // ========================================

    function loadFreezeAccount() {
        contentArea.innerHTML = `
            <h2 class="text-danger mb-4"><i class="fas fa-exclamation-triangle mr-2"></i> Hesabı Kapat</h2>
            
            <div class="alert alert-danger">
                <i class="fas fa-exclamation-triangle mr-2"></i> 
                <strong>Dikkat!</strong> Bu işlem geri alınamaz. Tüm verileriniz silinecektir.
            </div>

            <div class="card border-danger">
                <div class="card-body">
                    <h5>Hesap Silme</h5>
                    <p>Hesabınızı kalıcı olarak silmek için aşağıdaki onay kutusunu işaretleyin ve şifrenizi girin.</p>
                    
                    <div class="form-check mb-3">
                        <input class="form-check-input" type="checkbox" id="deleteConfirm">
                        <label class="form-check-label" for="deleteConfirm">
                            Hesabımı kalıcı olarak silmek istediğimi onaylıyorum.
                        </label>
                    </div>
                    
                    <input type="password" class="form-control mb-3" id="deletePassword" placeholder="Şifrenizi girin">
                    
                    <button id="deleteAccountBtn" class="btn btn-danger">
                        <i class="fas fa-trash-alt mr-2"></i> Hesabı Kalıcı Olarak Sil
                    </button>
                </div>
            </div>
            <div id="deleteMessage" class="mt-3"></div>
        `;

        document.getElementById('deleteAccountBtn').addEventListener('click', () => {
            const confirmed = document.getElementById('deleteConfirm').checked;
            const password = document.getElementById('deletePassword').value;

            if (!confirmed) {
                showMessage('deleteMessage', '<i class="fas fa-times-circle mr-2"></i> Lütfen onay kutusunu işaretleyin!', 'danger');
                return;
            }
            if (password !== user.password) {
                showMessage('deleteMessage', '<i class="fas fa-times-circle mr-2"></i> Şifre hatalı!', 'danger');
                return;
            }

            // Delete user data
            let users = getUsers();
            users = users.filter(u => u.email !== user.email);
            saveUsers(users);

            // Delete appointments
            const allApps = JSON.parse(localStorage.getItem('userAppointments') || '[]');
            const filteredApps = allApps.filter(app => app.userId !== user.email);
            localStorage.setItem('userAppointments', JSON.stringify(filteredApps));

            // Clear session
            sessionStorage.clear();

            alert('Hesabınız başarıyla silindi. Anasayfaya yönlendiriliyorsunuz...');
            window.location.href = 'register.html';
        });
    }

    // ========================================
    // STEP 9: EXTERNAL LOGINS
    // ========================================

    function loadExternalLogins() {
        const externalAccounts = user.externalLogins || [];
        
        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-link mr-2"></i> Harici Giriş Hesapları</h2>
            
            <div class="alert alert-info">
                <i class="fas fa-info-circle mr-2"></i> Hesabınızı sosyal medya hesaplarınızla bağlayabilirsiniz.
            </div>

            <div class="card mb-3">
                <div class="card-body">
                    <h5><i class="fab fa-google mr-2"></i> Google</h5>
                    <button class="btn btn-outline-danger" data-provider="google">
                        ${externalAccounts.includes('google') ? 'Bağlantıyı Kes' : 'Google ile Bağlan'}
                    </button>
                </div>
            </div>

            <div class="card mb-3">
                <div class="card-body">
                    <h5><i class="fab fa-facebook mr-2"></i> Facebook</h5>
                    <button class="btn btn-outline-primary" data-provider="facebook">
                        ${externalAccounts.includes('facebook') ? 'Bağlantıyı Kes' : 'Facebook ile Bağlan'}
                    </button>
                </div>
            </div>

            <div class="card mb-3">
                <div class="card-body">
                    <h5><i class="fab fa-twitter mr-2"></i> Twitter</h5>
                    <button class="btn btn-outline-info" data-provider="twitter">
                        ${externalAccounts.includes('twitter') ? 'Bağlantıyı Kes' : 'Twitter ile Bağlan'}
                    </button>
                </div>
            </div>
            <div id="externalMessage" class="mt-3"></div>
        `;

        document.querySelectorAll('[data-provider]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const provider = e.target.getAttribute('data-provider');
                if (!user.externalLogins) user.externalLogins = [];
                
                if (user.externalLogins.includes(provider)) {
                    user.externalLogins = user.externalLogins.filter(p => p !== provider);
                    showMessage('externalMessage', `${provider} bağlantısı kesildi!`, 'warning');
                } else {
                    user.externalLogins.push(provider);
                    showMessage('externalMessage', `${provider} ile bağlantı kuruldu!`, 'success');
                }
                updateCurrentUser(user);
                setTimeout(() => loadExternalLogins(), 2000);
            });
        });
    }

    // ========================================
    // STEP 10: LOGIN HISTORY
    // ========================================

    function loadLoginHistory() {
        const history = getLoginHistory(user.email);
        
        let historyHTML = '';
        if (history.length === 0) {
            historyHTML = '<tr><td colspan="4" class="text-center">Henüz giriş geçmişi bulunmuyor.</td></tr>';
        } else {
            historyHTML = history.map(h => `
                <tr>
                    <td>${h.date}</td>
                    <td>${h.time}</td>
                    <td><small>${h.device}</small></td>
                    <td><span class="badge badge-success">Başarılı</span></td>
                </tr>
            `).join('');
        }

        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-history mr-2"></i> Giriş Geçmişi</h2>
            
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    <thead class="thead-dark">
                        <tr>
                            <th>Tarih</th>
                            <th>Saat</th>
                            <th>Cihaz</th>
                            <th>Durum</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${historyHTML}
                    </tbody>
                </table>
            </div>
        `;
    }

    // ========================================
    // STEP 11: NOTIFICATION SETTINGS
    // ========================================

    function loadNotificationSettings() {
        const settings = user.notificationSettings || {
            email: true,
            sms: false,
            push: true
        };

        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-bell mr-2"></i> Bildirim Ayarları</h2>
            
            <div class="card">
                <div class="card-body">
                    <div class="form-check mb-3">
                        <input class="form-check-input" type="checkbox" id="emailNotif" ${settings.email ? 'checked' : ''}>
                        <label class="form-check-label" for="emailNotif">
                            <i class="fas fa-envelope mr-2"></i> E-posta Bildirimleri
                        </label>
                    </div>
                    <div class="form-check mb-3">
                        <input class="form-check-input" type="checkbox" id="smsNotif" ${settings.sms ? 'checked' : ''}>
                        <label class="form-check-label" for="smsNotif">
                            <i class="fas fa-sms mr-2"></i> SMS Bildirimleri
                        </label>
                    </div>
                    <div class="form-check mb-3">
                        <input class="form-check-input" type="checkbox" id="pushNotif" ${settings.push ? 'checked' : ''}>
                        <label class="form-check-label" for="pushNotif">
                            <i class="fas fa-mobile-alt mr-2"></i> Push Bildirimleri
                        </label>
                    </div>
                    <button id="saveNotifBtn" class="btn btn-primary">
                        <i class="fas fa-save mr-2"></i> Ayarları Kaydet
                    </button>
                </div>
            </div>
            <div id="notifMessage" class="mt-3"></div>
        `;

        document.getElementById('saveNotifBtn').addEventListener('click', () => {
            user.notificationSettings = {
                email: document.getElementById('emailNotif').checked,
                sms: document.getElementById('smsNotif').checked,
                push: document.getElementById('pushNotif').checked
            };
            updateCurrentUser(user);
            showMessage('notifMessage', '<i class="fas fa-check-circle mr-2"></i> Bildirim ayarları güncellendi!', 'success');
        });
    }

    // ========================================
    // APPOINTMENTS SECTION
    // ========================================

    function loadAppointments() {
        const appointments = getAppointments(user.email);
        
        let appointmentsHTML = '';
        if (appointments.length === 0) {
            appointmentsHTML = '<tr><td colspan="4" class="text-center">Randevunuz bulunmuyor.</td></tr>';
        } else {
            appointmentsHTML = appointments.map(app => `
                <tr>
                    <td>${app.date}</td>
                    <td>${app.time}</td>
                    <td>${app.lawyer.split('(')[0].trim()}</td>
                    <td>${app.area}</td>
                </tr>
            `).join('');
        }

        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-calendar-check mr-2"></i> Randevularım (${appointments.length})</h2>
            
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    <thead class="thead-dark">
                        <tr>
                            <th>Tarih</th>
                            <th>Saat</th>
                            <th>Avukat</th>
                            <th>Uzmanlık Alanı</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${appointmentsHTML}
                    </tbody>
                </table>
            </div>
            <a href="randevu-al.html" class="btn btn-success mt-3">
                <i class="fas fa-plus mr-2"></i> Yeni Randevu Oluştur
            </a>
        `;
    }

    // ========================================
    // HELP SECTION
    // ========================================

    function loadHelp() {
        contentArea.innerHTML = `
            <h2 class="text-primary mb-4"><i class="fas fa-question-circle mr-2"></i> Yardım ve Destek</h2>
            
            <div class="accordion" id="helpAccordion">
                <div class="card">
                    <div class="card-header" id="headingOne">
                        <h5 class="mb-0">
                            <button class="btn btn-link" type="button" data-toggle="collapse" data-target="#collapseOne">
                                Şifremi nasıl değiştiririm?
                            </button>
                        </h5>
                    </div>
                    <div id="collapseOne" class="collapse" data-parent="#helpAccordion">
                        <div class="card-body">
                            Sol menüden "Şifre" bölümüne giderek mevcut şifrenizi doğrulayın ve yeni şifrenizi belirleyin.
                        </div>
                    </div>
                </div>
                <div class="card">
                    <div class="card-header" id="headingTwo">
                        <h5 class="mb-0">
                            <button class="btn btn-link collapsed" type="button" data-toggle="collapse" data-target="#collapseTwo">
                                Randevu nasıl alırım?
                            </button>
                        </h5>
                    </div>
                    <div id="collapseTwo" class="collapse" data-parent="#helpAccordion">
                        <div class="card-body">
                            "Randevularım" bölümünden "Yeni Randevu Oluştur" butonuna tıklayarak randevu oluşturabilirsiniz.
                        </div>
                    </div>
                </div>
            </div>

            <div class="card mt-4">
                <div class="card-body">
                    <h5>İletişim</h5>
                    <p><i class="fas fa-envelope mr-2"></i> info@adaletburosu.com.tr</p>
                    <p><i class="fas fa-phone mr-2"></i> +90 555 123 45 67</p>
                </div>
            </div>
        `;
    }

    // ========================================
    // NAVIGATION SYSTEM
    // ========================================

    function switchTab(target) {
        sidebarButtons.forEach(btn => btn.classList.remove('active'));
        const clickedBtn = document.querySelector(`[data-target="${target}"]`);
        if (clickedBtn) clickedBtn.classList.add('active');

        switch(target) {
            case 'dashboard':
                loadDashboard();
                break;
            case 'profil':
                loadProfile();
                break;
            case 'email':
                loadEmailVerification();
                break;
            case 'sifre':
                loadChangePassword();
                break;
            case '2fa':
                load2FA();
                break;
            case 'kisisel-veriler':
                loadPersonalData();
                break;
            case 'harici-girisler':
                loadExternalLogins();
                break;
            case 'randevularim':
                loadAppointments();
                break;
            case 'gecmis':
                loadLoginHistory();
                break;
            case 'bildirimler':
                loadNotificationSettings();
                break;
            case 'yardim':
                loadHelp();
                break;
            case 'dondur':
                loadFreezeAccount();
                break;
        }
    }

    // Event Listeners
    sidebarButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const target = button.getAttribute('data-target');
            if (target) switchTab(target);
        });
    });

    // Initialize Dashboard
    switchTab('dashboard');

    // Save login history on page load
    if (!sessionStorage.getItem('loginHistorySaved')) {
        saveLoginHistory(user.email);
        sessionStorage.setItem('loginHistorySaved', 'true');
    }
});

// Logout Function
window.logout = function() {
    sessionStorage.clear();
    window.location.href = 'login.html';
}