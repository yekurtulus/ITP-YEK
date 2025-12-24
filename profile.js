document.addEventListener('DOMContentLoaded', () => {
    // --- TEMEL DEĞİŞKENLER VE OTURUM KONTROLÜ ---
    const userInfoDisplay = document.getElementById('userInfoDisplay');
    const contentArea = document.getElementById('account-content-area');
    const sidebarButtons = document.querySelectorAll('#account-sidebar .list-group-item');
    const loggedInUserJson = sessionStorage.getItem('loggedInUser');

    if (!loggedInUserJson) {
        userInfoDisplay.innerHTML = `<div class="alert alert-danger text-center">Bu sayfayı görüntülemek için giriş yapmalısınız. <a href="login.html" class="alert-link">Giriş sayfasına git</a></div>`;
        return;
    }

    const user = JSON.parse(loggedInUserJson);

    // --- RANDEVU VERİSİNİ ÇEKME FONKSİYONU ---
    function getAppointments(email) {
        const apps = localStorage.getItem('userAppointments');
        if (!apps) return [];
        const allAppointments = JSON.parse(apps);
        return allAppointments.filter(app => app.userId === email);
    }

    // --- SEKMELERİ YÖNETEN ANA FONKSİYON ---
    function switchAccountTab(target) {
        // 1. Sol menüdeki aktif rengi (mavi) güncelle
        sidebarButtons.forEach(btn => btn.classList.remove('active'));
        const clickedBtn = document.querySelector(`[data-target="${target}"]`);
        if (clickedBtn) clickedBtn.classList.add('active');

        // 2. İçerik Temizliği ve Yükleme
        if (target === 'randevularim') {
            // RANDEVULARIM SEKMESİ
            userInfoDisplay.style.display = 'block';
            contentArea.style.display = 'none';
            loadAppointments(); // Randevu tablosunu yükle
        } 
        else if (target === 'profil') {
            // PROFİL SEKMESİ (ADIM 2'DEKİ FORM BURADA)
            userInfoDisplay.style.display = 'none';
            contentArea.style.display = 'block';
            
            contentArea.innerHTML = `
                <div class="p-2">
                    <h3 class="text-primary border-bottom pb-2 mb-4 text-uppercase">Profil Bilgileri</h3>
                    <div class="row">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="font-weight-bold">Kullanıcı Adı</label>
                                <input type="text" class="form-control" value="${user.email.split('@')[0]}" disabled>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label class="font-weight-bold">E-posta Adresi</label>
                                <div class="input-group">
                                    <input type="text" class="form-control" value="${user.email}" disabled>
                                    <div class="input-group-append">
                                        <span class="input-group-text text-success">✓</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="font-weight-bold">Ad Soyad</label>
                        <input type="text" id="profileName" class="form-control" value="${user.name || ''}" placeholder="Adınızı giriniz">
                    </div>
                    <div class="form-group">
                        <label class="font-weight-bold">Telefon Numarası</label>
                        <input type="text" id="profilePhone" class="form-control" value="${user.phone || ''}" placeholder="05xx xxx xx xx">
                    </div>
                    <button id="updateProfileBtn" class="btn btn-primary px-4 py-2 mt-3 shadow-sm">Bilgileri Güncelle</button>
                    <div id="profileUpdateMessage" class="mt-3"></div>
                </div>
            `;
        } 
        else {
            // DİĞER TÜM SEKMELER (Şimdilik mesaj gösterir)
            userInfoDisplay.style.display = 'none';
            contentArea.style.display = 'block';
            contentArea.innerHTML = `
                <div class="text-center py-5">
                    <h3 class="text-primary text-uppercase">${target.replace('-', ' ')} İŞLEMLERİ</h3>
                    <div class="alert alert-info mt-3">
                        Bu bölümün özellikleri bir sonraki adımlarda eklenecektir.
                    </div>
                </div>`;
        }
    }

    // --- RANDEVU TABLOSUNU OLUŞTURAN FONKSİYON ---
    function loadAppointments() {
        const userAppointments = getAppointments(user.email);
        const appointmentListHTML = userAppointments.length > 0
            ? `
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    <thead class="bg-primary text-white">
                        <tr>
                            <th>Tarih</th>
                            <th>Saat</th>
                            <th>Avukat</th>
                            <th>Uzmanlık Alanı</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${userAppointments.map(app => `
                            <tr>
                                <td>${app.date}</td>
                                <td>${app.time}</td>
                                <td>${app.lawyer.split('(')[0].trim()}</td>
                                <td>${app.area}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>`
            : `<div class="alert alert-info text-center">Randevunuz bulunmamaktadır. Hemen Randevu Alın!</div>`;

        userInfoDisplay.innerHTML = `
            <h2 class="mt-4 mb-4 text-primary"><i class="fa fa-calendar-check mr-2"></i> Randevularım (${userAppointments.length})</h2>
            ${appointmentListHTML}
            <div class="alert alert-warning mt-4">
                <a href="randevu-al.html" class="alert-link">Yeni Randevu Oluşturmak için Tıklayın.</a>
            </div>
        `;
    }

    // --- BUTON TIKLAMA DİNLEYİCİLERİ ---
    sidebarButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const target = button.getAttribute('data-target');
            switchAccountTab(target);
        });
    });

    // Sayfa ilk açıldığında varsayılan olarak Profil gelsin
    switchAccountTab('profil');


document.body.addEventListener('click', function (e) {
        if (e.target && e.target.id === 'updateProfileBtn') {
            
            // 1. Kutucuklardaki yeni değerleri alıyoruz
            const newName = document.getElementById('profileName').value.trim();
            const newPhone = document.getElementById('profilePhone').value.trim();
            const messageArea = document.getElementById('profileUpdateMessage');

            if (!newName) {
                messageArea.innerHTML = `<div class="alert alert-danger">Ad Soyad alanı boş bırakılamaz!</div>`;
                return;
            }

            // 2. Mevcut kullanıcıyı sessionStorage'dan al
            let currentUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
            
            // 3. Bilgileri güncelle
            currentUser.name = newName;
            currentUser.phone = newPhone;

            // 4. GÜNCELLEME: sessionStorage (Oturum) güncelle
            sessionStorage.setItem('loggedInUser', JSON.stringify(currentUser));

            // 5. GÜNCELLEME: localStorage (Ana Veritabanı) güncelle
            let allUsers = JSON.parse(localStorage.getItem('users')) || [];
            const userIndex = allUsers.findIndex(u => u.email === currentUser.email);
            
            if (userIndex !== -1) {
                allUsers[userIndex].name = newName;
                allUsers[userIndex].phone = newPhone;
                localStorage.setItem('users', JSON.stringify(allUsers));
            }

            // 6. Kullanıcıya başarı mesajı göster
            messageArea.innerHTML = `<div class="alert alert-success">✅ Bilgileriniz başarıyla güncellendi!</div>`;
            
            // Mesajı 3 saniye sonra kaldır
            setTimeout(() => {
                messageArea.innerHTML = "";
            }, 3000);

            console.log("Profil güncellendi:", currentUser);
        }
      });

});