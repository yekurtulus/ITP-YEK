// ========================================
// ATTORNEY MANAGEMENT - PART 2
// Full CRUD with Base64 Image Upload & Review System
// ========================================

// ========================================
// STEP 5: ATTORNEY CRUD OPERATIONS
// ========================================

/**
 * Loads and renders the attorney management interface
 */
window.loadAttorneyManagement = function() {
    const contentArea = document.getElementById('adminContent');
    const attorneys = getAttorneys();
    const specializations = getSubCategories();
    const mainCategories = getMainCategories();

    let attorneyRows = '';
    if (attorneys.length === 0) {
        attorneyRows = '<tr><td colspan="8" class="text-center">Henüz avukat bulunmuyor.</td></tr>';
    } else {
        attorneyRows = attorneys.map((attorney, index) => {
            const spec = specializations.find(s => s.id === attorney.specializationId);
            const mainCat = mainCategories.find(m => m.id === (spec ? spec.mainCategoryId : 0));
            
            return `
                <tr>
                    <td>${index + 1}</td>
                    <td>
                        <img src="${attorney.photoBase64}" alt="${attorney.fullName}" 
                             style="width: 50px; height: 50px; object-fit: cover; border-radius: 50%;">
                    </td>
                    <td><strong>${attorney.fullName}</strong><br><small class="text-muted">${attorney.barId}</small></td>
                    <td>${attorney.hourlyRate} ₺/saat</td>
                    <td>${attorney.yearsOfExperience} yıl</td>
                    <td>${mainCat ? mainCat.name : '-'}<br><small>${spec ? spec.name : '-'}</small></td>
                    <td>
                        <i class="fas fa-star text-warning"></i> ${attorney.averageRating.toFixed(1)} 
                        <small>(${attorney.totalReviews})</small>
                    </td>
                    <td>
                        <button class="btn btn-sm btn-info" onclick="viewAttorneyDetail(${attorney.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-warning" onclick="editAttorney(${attorney.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteAttorney(${attorney.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    contentArea.innerHTML = `
        <h2 class="mb-4"><i class="fas fa-user-tie mr-2"></i> Avukat Profilleri Yönetimi</h2>
        
        <button class="btn btn-success mb-3" onclick="showAddAttorneyModal()">
            <i class="fas fa-plus mr-2"></i> Yeni Avukat Ekle
        </button>

        <div class="table-responsive">
            <table class="table table-bordered table-hover">
                <thead class="thead-dark">
                    <tr>
                        <th width="50">#</th>
                        <th width="70">Foto</th>
                        <th>İsim / Baro No</th>
                        <th>Ücret</th>
                        <th>Tecrübe</th>
                        <th>Uzmanlık</th>
                        <th>Değerlendirme</th>
                        <th width="200">İşlemler</th>
                    </tr>
                </thead>
                <tbody>
                    ${attorneyRows}
                </tbody>
            </table>
        </div>

        <!-- ATTORNEY MODAL -->
        <div class="modal fade" id="attorneyModal" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title" id="attorneyModalTitle">Yeni Avukat Ekle</h5>
                        <button type="button" class="close text-white" data-dismiss="modal">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="attorneyForm">
                            <input type="hidden" id="attorneyId">
                            
                            <div class="row">
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label>Avukat Adı Soyadı *</label>
                                        <input type="text" class="form-control" id="attorneyFullName" 
                                               placeholder="Av. Yüsra Elif Ünlü" required>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label>Baro Sicil No *</label>
                                        <input type="text" class="form-control" id="attorneyBarId" 
                                               placeholder="İstanbul/12345" required>
                                    </div>
                                </div>
                            </div>

                            <div class="row">
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label>Ana Kategori *</label>
                                        <select class="form-control" id="attorneyMainCat" required>
                                            <option value="">Seçiniz...</option>
                                            ${mainCategories.map(m => `<option value="${m.id}">${m.name}</option>`).join('')}
                                        </select>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="form-group">
                                        <label>Uzmanlık Alanı *</label>
                                        <select class="form-control" id="attorneySpecialization" required>
                                            <option value="">Önce ana kategori seçin...</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div class="form-group">
                                <label>Biyografi / Özet *</label>
                                <textarea class="form-control" id="attorneyBio" rows="3" 
                                          placeholder="Kısa özgeçmiş ve uzmanlık bilgisi..." required></textarea>
                            </div>

                            <div class="row">
                                <div class="col-md-4">
                                    <div class="form-group">
                                        <label>Saatlik Ücret (₺) *</label>
                                        <input type="number" class="form-control" id="attorneyRate" 
                                               min="0" step="50" required>
                                    </div>
                                </div>
                                <div class="col-md-4">
                                    <div class="form-group">
                                        <label>Tecrübe (Yıl) *</label>
                                        <input type="number" class="form-control" id="attorneyExperience" 
                                               min="0" required>
                                    </div>
                                </div>
                                <div class="col-md-4">
                                    <div class="form-group">
                                        <label>İletişim E-posta</label>
                                        <input type="email" class="form-control" id="attorneyEmail" 
                                               placeholder="avukat@adalet.com">
                                    </div>
                                </div>
                            </div>

                            <div class="form-group">
                                <label>Eğitim Bilgisi</label>
                                <input type="text" class="form-control" id="attorneyEducation" 
                                       placeholder="İstanbul Üniversitesi Hukuk Fakültesi">
                            </div>

                            <div class="form-group">
                                <label>Profil Fotoğrafı *</label>
                                <input type="file" class="form-control-file" id="attorneyPhotoInput" 
                                       accept="image/*" onchange="handleAttorneyPhotoUpload(event)">
                                <small class="form-text text-muted">
                                    JPG, PNG veya WebP formatında fotoğraf yükleyin (max 2MB)
                                </small>
                                <input type="hidden" id="attorneyPhotoBase64">
                                <div id="photoPreview" class="mt-2"></div>
                            </div>

                            <button type="submit" class="btn btn-primary btn-block">
                                <i class="fas fa-save mr-2"></i> Avukat Profilini Kaydet
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>

        <!-- ATTORNEY DETAIL VIEW MODAL -->
        <div class="modal fade" id="attorneyDetailModal" tabindex="-1">
            <div class="modal-dialog modal-xl">
                <div class="modal-content">
                    <div class="modal-header bg-info text-white">
                        <h5 class="modal-title">Avukat Profil Detayları</h5>
                        <button type="button" class="close text-white" data-dismiss="modal">&times;</button>
                    </div>
                    <div class="modal-body" id="attorneyDetailContent"></div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Kapat</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Attach event handlers
    setTimeout(() => {
        // Main category change handler
        const mainCatSelect = document.getElementById('attorneyMainCat');
        if (mainCatSelect) {
            mainCatSelect.addEventListener('change', (e) => {
                const mainCatId = parseInt(e.target.value);
                const specSelect = document.getElementById('attorneySpecialization');
                const filteredSpecs = specializations.filter(s => s.mainCategoryId === mainCatId);
                
                specSelect.innerHTML = filteredSpecs.length > 0
                    ? filteredSpecs.map(s => `<option value="${s.id}">${s.name}</option>`).join('')
                    : '<option value="">Bu kategoride uzmanlık alanı yok</option>';
            });
        }

        // Form submit
        const form = document.getElementById('attorneyForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                saveAttorney();
            });
        }
    }, 100);
};

/**
 * Handles attorney photo upload and converts to Base64
 * @param {Event} event - File input change event
 */
window.handleAttorneyPhotoUpload = function(event) {
    const file = event.target.files[0];
    const preview = document.getElementById('photoPreview');
    
    if (!file) {
        preview.innerHTML = '';
        document.getElementById('attorneyPhotoBase64').value = '';
        return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
        alert('Dosya boyutu 2MB\'dan küçük olmalıdır!');
        event.target.value = '';
        return;
    }

    // Validate file type
    if (!file.type.match('image.*')) {
        alert('Lütfen geçerli bir resim dosyası seçin!');
        event.target.value = '';
        return;
    }

    // Convert to Base64
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64String = e.target.result;
        document.getElementById('attorneyPhotoBase64').value = base64String;
        
        // Show preview
        preview.innerHTML = `
            <img src="${base64String}" alt="Preview" 
                 style="max-width: 200px; max-height: 200px; border-radius: 10px; border: 2px solid #ddd;">
        `;
    };
    reader.readAsDataURL(file);
};

/**
 * Shows modal for adding new attorney
 */
window.showAddAttorneyModal = function() {
    document.getElementById('attorneyModalTitle').textContent = 'Yeni Avukat Ekle';
    document.getElementById('attorneyForm').reset();
    document.getElementById('attorneyId').value = '';
    document.getElementById('attorneyPhotoBase64').value = '';
    document.getElementById('photoPreview').innerHTML = '';
    document.getElementById('attorneySpecialization').innerHTML = '<option value="">Önce ana kategori seçin...</option>';
    $('#attorneyModal').modal('show');
};

/**
 * Loads existing attorney for editing
 * @param {number} attorneyId - Attorney ID
 */
window.editAttorney = function(attorneyId) {
    const attorneys = getAttorneys();
    const attorney = attorneys.find(a => a.id === attorneyId);
    if (!attorney) return;

    const specializations = getSubCategories();
    const spec = specializations.find(s => s.id === attorney.specializationId);

    document.getElementById('attorneyModalTitle').textContent = 'Avukat Profilini Düzenle';
    document.getElementById('attorneyId').value = attorney.id;
    document.getElementById('attorneyFullName').value = attorney.fullName;
    document.getElementById('attorneyBarId').value = attorney.barId;
    document.getElementById('attorneyBio').value = attorney.bio;
    document.getElementById('attorneyRate').value = attorney.hourlyRate;
    document.getElementById('attorneyExperience').value = attorney.yearsOfExperience;
    document.getElementById('attorneyEmail').value = attorney.contactEmail || '';
    document.getElementById('attorneyEducation').value = attorney.educationInfo || '';
    document.getElementById('attorneyPhotoBase64').value = attorney.photoBase64;
    
    // Show existing photo
    document.getElementById('photoPreview').innerHTML = `
        <img src="${attorney.photoBase64}" alt="Current" 
             style="max-width: 200px; max-height: 200px; border-radius: 10px; border: 2px solid #ddd;">
        <p class="text-muted small mt-1">Mevcut fotoğraf (değiştirmek için yeni dosya seçin)</p>
    `;

    document.getElementById('attorneyMainCat').value = spec ? spec.mainCategoryId : '';
    
    // Trigger change to load specializations
    document.getElementById('attorneyMainCat').dispatchEvent(new Event('change'));
    
    setTimeout(() => {
        document.getElementById('attorneySpecialization').value = attorney.specializationId;
    }, 50);

    $('#attorneyModal').modal('show');
};

/**
 * Saves (creates or updates) an attorney profile
 */
window.saveAttorney = function() {
    const id = document.getElementById('attorneyId').value;
    const fullName = document.getElementById('attorneyFullName').value.trim();
    const barId = document.getElementById('attorneyBarId').value.trim();
    const bio = document.getElementById('attorneyBio').value.trim();
    const hourlyRate = parseFloat(document.getElementById('attorneyRate').value);
    const yearsOfExperience = parseInt(document.getElementById('attorneyExperience').value);
    const contactEmail = document.getElementById('attorneyEmail').value.trim();
    const educationInfo = document.getElementById('attorneyEducation').value.trim();
    const specializationId = parseInt(document.getElementById('attorneySpecialization').value);
    const photoBase64 = document.getElementById('attorneyPhotoBase64').value;

    // Validation
    if (!fullName || !barId || !bio || !hourlyRate || !yearsOfExperience || !specializationId) {
        alert('Lütfen tüm zorunlu alanları doldurun!');
        return;
    }

    if (!photoBase64) {
        alert('Lütfen bir profil fotoğrafı yükleyin!');
        return;
    }

    let attorneys = getAttorneys();

    if (id) {
        // Update existing
        const index = attorneys.findIndex(a => a.id == id);
        if (index !== -1) {
            attorneys[index] = {
                ...attorneys[index],
                fullName,
                barId,
                bio,
                hourlyRate,
                yearsOfExperience,
                contactEmail,
                educationInfo,
                specializationId,
                photoBase64
            };
        }
    } else {
        // Add new
        const newId = attorneys.length > 0 ? Math.max(...attorneys.map(a => a.id)) + 1 : 1;
        attorneys.push({
            id: newId,
            fullName,
            barId,
            bio,
            hourlyRate,
            yearsOfExperience,
            contactEmail,
            educationInfo,
            specializationId,
            photoBase64,
            averageRating: 0,
            totalReviews: 0
        });
    }

    saveAttorneys(attorneys);
    $('#attorneyModal').modal('hide');
    loadAttorneyManagement();
    showAdminMessage('✅ Avukat profili başarıyla kaydedildi!', 'success');
};

/**
 * Displays detailed attorney information in modal
 * @param {number} attorneyId - Attorney ID
 */
window.viewAttorneyDetail = function(attorneyId) {
    const attorneys = getAttorneys();
    const specializations = getSubCategories();
    const mainCategories = getMainCategories();
    const attorney = attorneys.find(a => a.id === attorneyId);
    
    if (!attorney) return;

    const spec = specializations.find(s => s.id === attorney.specializationId);
    const mainCat = mainCategories.find(m => m.id === (spec ? spec.mainCategoryId : 0));
    
    // Get reviews for this attorney
    const reviews = getReviews().filter(r => r.attorneyId === attorneyId);

    let reviewsHTML = '';
    if (reviews.length > 0) {
        reviewsHTML = reviews.map(review => `
            <div class="card mb-2">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <h6 class="mb-1">${review.clientName}</h6>
                            <small class="text-muted">${review.date}</small>
                        </div>
                        <div>
                            ${generateStarRating(review.rating)}
                        </div>
                    </div>
                    <p class="mb-0 mt-2">${review.comment}</p>
                </div>
            </div>
        `).join('');
    } else {
        reviewsHTML = '<p class="text-muted">Henüz değerlendirme yapılmamış.</p>';
    }

    document.getElementById('attorneyDetailContent').innerHTML = `
        <div class="row">
            <div class="col-md-4 text-center">
                <img src="${attorney.photoBase64}" alt="${attorney.fullName}" 
                     class="img-fluid rounded" style="max-width: 100%; border: 3px solid #ddd;">
                <h4 class="mt-3">${attorney.fullName}</h4>
                <p class="text-muted">${attorney.barId}</p>
                <div class="mb-3">
                    ${generateStarRating(attorney.averageRating)}
                    <div class="text-muted small">${attorney.averageRating.toFixed(1)} / 5.0 (${attorney.totalReviews} değerlendirme)</div>
                </div>
            </div>
            <div class="col-md-8">
                <h5 class="border-bottom pb-2">Profil Bilgileri</h5>
                <div class="row mb-3">
                    <div class="col-md-6">
                        <p><strong>Uzmanlık Alanı:</strong><br>${spec ? spec.name : '-'}</p>
                        <p><strong>Ana Kategori:</strong><br>${mainCat ? mainCat.name : '-'}</p>
                    </div>
                    <div class="col-md-6">
                        <p><strong>Tecrübe:</strong><br>${attorney.yearsOfExperience} yıl</p>
                        <p><strong>Saatlik Ücret:</strong><br>${attorney.hourlyRate} ₺</p>
                    </div>
                </div>

                <h6 class="text-primary">Biyografi</h6>
                <p>${attorney.bio}</p>

                <h6 class="text-primary mt-3">Eğitim</h6>
                <p>${attorney.educationInfo || 'Belirtilmemiş'}</p>

                <h6 class="text-primary mt-3">İletişim</h6>
                <p><i class="fas fa-envelope mr-2"></i> ${attorney.contactEmail || 'Belirtilmemiş'}</p>

                <h5 class="border-bottom pb-2 mt-4">Müvekkil Değerlendirmeleri</h5>
                ${reviewsHTML}
            </div>
        </div>
    `;
    
    $('#attorneyDetailModal').modal('show');
};

/**
 * Generates star rating HTML
 * @param {number} rating - Rating value (0-5)
 * @returns {string} HTML for star display
 */
function generateStarRating(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = (rating % 1) >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star text-warning"></i>';
    }
    
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt text-warning"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star text-warning"></i>';
    }
    
    return starsHTML;
}

/**
 * Deletes an attorney profile
 * @param {number} attorneyId - Attorney ID to delete
 */
window.deleteAttorney = function(attorneyId) {
    if (confirm('Bu avukat profilini silmek istediğinizden emin misiniz? Tüm randevular ve değerlendirmeler de silinecektir.')) {
        let attorneys = getAttorneys();
        attorneys = attorneys.filter(a => a.id !== attorneyId);
        saveAttorneys(attorneys);
        
        // Also delete reviews for this attorney
        let reviews = getReviews();
        reviews = reviews.filter(r => r.attorneyId !== attorneyId);
        saveReviews(reviews);
        
        loadAttorneyManagement();
        showAdminMessage('✅ Avukat profili silindi!', 'success');
    }
};

// ========================================
// STEP 6: REVIEW MANAGEMENT
// ========================================

/**
 * Loads review management interface
 */
window.loadReviewManagement = function() {
    const contentArea = document.getElementById('adminContent');
    const reviews = getReviews();
    const attorneys = getAttorneys();

    let reviewRows = '';
    if (reviews.length === 0) {
        reviewRows = '<tr><td colspan="6" class="text-center">Henüz değerlendirme bulunmuyor.</td></tr>';
    } else {
        reviewRows = reviews.map((review, index) => {
            const attorney = attorneys.find(a => a.id === review.attorneyId);
            return `
                <tr>
                    <td>${index + 1}</td>
                    <td>${review.clientName}</td>
                    <td>${attorney ? attorney.fullName : 'Bilinmiyor'}</td>
                    <td>${generateStarRating(review.rating)} (${review.rating}/5)</td>
                    <td><small>${review.comment.substring(0, 50)}${review.comment.length > 50 ? '...' : ''}</small></td>
                    <td>
                        <button class="btn btn-sm btn-info" onclick="viewReviewDetail(${review.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteReview(${review.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    contentArea.innerHTML = `
        <h2 class="mb-4"><i class="fas fa-star mr-2"></i> Değerlendirme Yönetimi</h2>

        <div class="alert alert-info">
            <i class="fas fa-info-circle mr-2"></i>
            Sadece "Tamamlanmış" randevusu olan müvekkiller değerlendirme yapabilir.
        </div>

        <div class="table-responsive">
            <table class="table table-bordered table-hover">
                <thead class="thead-dark">
                    <tr>
                        <th width="50">#</th>
                        <th>Müvekkil</th>
                        <th>Avukat</th>
                        <th width="150">Puan</th>
                        <th>Yorum Özeti</th>
                        <th width="150">İşlemler</th>
                    </tr>
                </thead>
                <tbody>
                    ${reviewRows}
                </tbody>
            </table>
        </div>
    `;
};

/**
 * Displays full review details
 * @param {number} reviewId - Review ID
 */
window.viewReviewDetail = function(reviewId) {
    const reviews = getReviews();
    const attorneys = getAttorneys();
    const review = reviews.find(r => r.id === reviewId);
    
    if (!review) return;
    
    const attorney = attorneys.find(a => a.id === review.attorneyId);

    alert(`Değerlendirme Detayları\n\nMüvekkil: ${review.clientName}\nAvukat: ${attorney ? attorney.fullName : 'Bilinmiyor'}\nPuan: ${review.rating}/5\nTarih: ${review.date}\n\nYorum:\n${review.comment}`);
};

/**
 * Deletes a review and recalculates attorney rating
 * @param {number} reviewId - Review ID to delete
 */
window.deleteReview = function(reviewId) {
    if (confirm('Bu değerlendirmeyi silmek istediğinizden emin misiniz?')) {
        let reviews = getReviews();
        const review = reviews.find(r => r.id === reviewId);
        if (!review) return;
        
        const attorneyId = review.attorneyId;
        reviews = reviews.filter(r => r.id !== reviewId);
        saveReviews(reviews);
        
        // Recalculate attorney rating
        recalculateAttorneyRating(attorneyId);
        
        loadReviewManagement();
        showAdminMessage('✅ Değerlendirme silindi ve avukat puanı güncellendi!', 'success');
    }
};

/**
 * Recalculates average rating for an attorney
 * @param {number} attorneyId - Attorney ID
 */
function recalculateAttorneyRating(attorneyId) {
    const reviews = getReviews().filter(r => r.attorneyId === attorneyId);
    let attorneys = getAttorneys();
    const attorneyIndex = attorneys.findIndex(a => a.id === attorneyId);
    
    if (attorneyIndex === -1) return;
    
    if (reviews.length === 0) {
        attorneys[attorneyIndex].averageRating = 0;
        attorneys[attorneyIndex].totalReviews = 0;
    } else {
        const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
        attorneys[attorneyIndex].averageRating = totalRating / reviews.length;
        attorneys[attorneyIndex].totalReviews = reviews.length;
    }
    
    saveAttorneys(attorneys);
}

/**
 * Displays admin message notification
 * @param {string} message - Message text
 * @param {string} type - Bootstrap alert type (success, danger, warning, info)
 */
function showAdminMessage(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `${message}<button type="button" class="close" data-dismiss="alert">&times;</button>`;
    const contentArea = document.getElementById('adminContent');
    contentArea.insertBefore(alertDiv, contentArea.firstChild);
    setTimeout(() => alertDiv.remove(), 5000);
}

// Initialize default data on first load
if (!localStorage.getItem('attorneyProfiles')) {
    initializeDefaultAttorneys();
}
if (!localStorage.getItem('mainLegalCategories')) {
    initializeDefaultCategories();
}
if (!localStorage.getItem('legalSpecializations')) {
    initializeDefaultSpecializations();
}