// ========================================
// ATTORNEY MARKETPLACE MANAGEMENT SYSTEM
// Complete CRUD+D for Legal Service Categories & Attorney Profiles
// English Comments | Turkish UI
// ========================================

// ========================================
// STEP 1: DATA STRUCTURE & STORAGE
// ========================================

/**
 * Retrieves all main legal service categories from localStorage
 * @returns {Array} Array of main category objects
 */
function getMainCategories() {
    const catsJson = localStorage.getItem('mainLegalCategories');
    return catsJson ? JSON.parse(catsJson) : initializeDefaultCategories();
}

/**
 * Saves main categories to localStorage
 * @param {Array} categories - Array of category objects
 */
function saveMainCategories(categories) {
    localStorage.setItem('mainLegalCategories', JSON.stringify(categories));
}

/**
 * Retrieves all legal sub-specializations from localStorage
 * @returns {Array} Array of sub-category objects
 */
function getSubCategories() {
    const subsJson = localStorage.getItem('legalSpecializations');
    return subsJson ? JSON.parse(subsJson) : initializeDefaultSpecializations();
}

/**
 * Saves sub-categories to localStorage
 * @param {Array} subCategories - Array of sub-category objects
 */
function saveSubCategories(subCategories) {
    localStorage.setItem('legalSpecializations', JSON.stringify(subCategories));
}

/**
 * Retrieves all attorney profiles from localStorage
 * @returns {Array} Array of attorney profile objects
 */
function getAttorneys() {
    const attrsJson = localStorage.getItem('attorneyProfiles');
    return attrsJson ? JSON.parse(attrsJson) : initializeDefaultAttorneys();
}

/**
 * Saves attorney profiles to localStorage
 * @param {Array} attorneys - Array of attorney objects
 */
function saveAttorneys(attorneys) {
    localStorage.setItem('attorneyProfiles', JSON.stringify(attorneys));
}

/**
 * Retrieves all attorney reviews from localStorage
 * @returns {Array} Array of review objects
 */
function getReviews() {
    const reviewsJson = localStorage.getItem('attorneyReviews');
    return reviewsJson ? JSON.parse(reviewsJson) : [];
}

/**
 * Saves attorney reviews to localStorage
 * @param {Array} reviews - Array of review objects
 */
function saveReviews(reviews) {
    localStorage.setItem('attorneyReviews', JSON.stringify(reviews));
}

// ========================================
// STEP 2: DEFAULT DATA INITIALIZATION
// ========================================

/**
 * Initializes default main legal categories
 * @returns {Array} Default main categories
 */
function initializeDefaultCategories() {
    const defaultCategories = [
        {
            id: 1,
            name: "Özel Hukuk",
            imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500&h=300&fit=crop",
            description: "Bireyler ve özel kuruluşlar arası hukuki ilişkiler"
        },
        {
            id: 2,
            name: "Kamu Hukuku",
            imageUrl: "https://images.unsplash.com/photo-1551135049-8a33b5883817?w=500&h=300&fit=crop",
            description: "Devlet ve kamu kurumlarıyla ilgili hukuk dalları"
        },
        {
            id: 3,
            name: "Ticaret Hukuku",
            imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
            description: "Ticari faaliyetler ve şirket hukuku"
        }
    ];
    saveMainCategories(defaultCategories);
    return defaultCategories;
}

/**
 * Initializes default legal specializations
 * @returns {Array} Default specializations
 */
function initializeDefaultSpecializations() {
    const defaultSpecs = [
        // Özel Hukuk Specializations
        { id: 1, name: "Boşanma ve Aile Hukuku", mainCategoryId: 1 },
        { id: 2, name: "Miras Hukuku", mainCategoryId: 1 },
        { id: 3, name: "Gayrimenkul Hukuku", mainCategoryId: 1 },
        { id: 4, name: "İş ve Sosyal Güvenlik Hukuku", mainCategoryId: 1 },
        { id: 5, name: "Borçlar ve Sözleşme Hukuku", mainCategoryId: 1 },
        
        // Kamu Hukuku Specializations
        { id: 6, name: "Ceza Hukuku", mainCategoryId: 2 },
        { id: 7, name: "İdare Hukuku", mainCategoryId: 2 },
        { id: 8, name: "Vergi Hukuku", mainCategoryId: 2 },
        
        // Ticaret Hukuku Specializations
        { id: 9, name: "Şirketler Hukuku", mainCategoryId: 3 },
        { id: 10, name: "Fikri Mülkiyet Hukuku", mainCategoryId: 3 },
        { id: 11, name: "Rekabet Hukuku", mainCategoryId: 3 }
    ];
    saveSubCategories(defaultSpecs);
    return defaultSpecs;
}

/**
 * Initializes default attorney profiles with realistic data
 * @returns {Array} Default attorney profiles
 */
function initializeDefaultAttorneys() {
    const defaultAttorneys = [
        {
            id: 1,
            fullName: "Av. Yüsra Elif Ünlü",
            barId: "İstanbul/45678",
            specializationId: 6, // Ceza Hukuku
            hourlyRate: 1500,
            bio: "15 yıllık deneyime sahip, ceza hukuku alanında uzman avukat. Ağır ceza mahkemelerinde başarılı savunmalar gerçekleştirmiştir.",
            photoBase64: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop",
            yearsOfExperience: 15,
            educationInfo: "İstanbul Üniversitesi Hukuk Fakültesi",
            contactEmail: "yusra.unlu@adaletburosu.com.tr",
            averageRating: 4.8,
            totalReviews: 24
        },
        {
            id: 2,
            fullName: "Av. Mehmet Kaya",
            barId: "Ankara/12345",
            specializationId: 1, // Boşanma Hukuku
            hourlyRate: 1200,
            bio: "Aile hukuku alanında 12 yıllık tecrübe. Özellikle boşanma ve velayet davalarında uzmanlaşmıştır.",
            photoBase64: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=300&h=400&fit=crop",
            yearsOfExperience: 12,
            educationInfo: "Ankara Üniversitesi Hukuk Fakültesi",
            contactEmail: "mehmet.kaya@adaletburosu.com.tr",
            averageRating: 4.9,
            totalReviews: 31
        },
        {
            id: 3,
            fullName: "Av. Ayşe Demir",
            barId: "İzmir/23456",
            specializationId: 2, // Miras Hukuku
            hourlyRate: 1800,
            bio: "Miras ve veraset hukukunda 20 yıllık deneyim. Karmaşık miras paylaşım davalarında uzman.",
            photoBase64: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=400&fit=crop",
            yearsOfExperience: 20,
            educationInfo: "Ege Üniversitesi Hukuk Fakültesi, Yüksek Lisans",
            contactEmail: "ayse.demir@adaletburosu.com.tr",
            averageRating: 5.0,
            totalReviews: 18
        },
        {
            id: 4,
            fullName: "Av. Can Yılmaz",
            barId: "İstanbul/34567",
            specializationId: 3, // Gayrimenkul Hukuku
            hourlyRate: 1600,
            bio: "Gayrimenkul ve imar hukukunda 14 yıl. Tapu iptali ve tescil davalarında geniş tecrübe.",
            photoBase64: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
            yearsOfExperience: 14,
            educationInfo: "Marmara Üniversitesi Hukuk Fakültesi",
            contactEmail: "can.yilmaz@adaletburosu.com.tr",
            averageRating: 4.7,
            totalReviews: 22
        },
        {
            id: 5,
            fullName: "Av. Zeynep Arslan",
            barId: "Ankara/45123",
            specializationId: 4, // İş Hukuku
            hourlyRate: 1400,
            bio: "İş ve sosyal güvenlik hukuku uzmanı. 11 yıldır işçi ve işveren davalarını yürütmektedir.",
            photoBase64: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300&h=400&fit=crop",
            yearsOfExperience: 11,
            educationInfo: "Hacettepe Üniversitesi Hukuk Fakültesi",
            contactEmail: "zeynep.arslan@adaletburosu.com.tr",
            averageRating: 4.6,
            totalReviews: 19
        },
        {
            id: 6,
            fullName: "Av. Burak Özkan",
            barId: "Bursa/56789",
            specializationId: 9, // Şirketler Hukuku
            hourlyRate: 2000,
            bio: "Şirketler hukuku ve kurumsal danışmanlık alanında 16 yıllık deneyim. Birleşme ve devralma işlemlerinde uzman.",
            photoBase64: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=400&fit=crop",
            yearsOfExperience: 16,
            educationInfo: "Koç Üniversitesi Hukuk Fakültesi",
            contactEmail: "burak.ozkan@adaletburosu.com.tr",
            averageRating: 4.9,
            totalReviews: 27
        },
        {
            id: 7,
            fullName: "Av. Elif Şahin",
            barId: "İstanbul/67890",
            specializationId: 10, // Fikri Mülkiyet
            hourlyRate: 1700,
            bio: "Fikri ve sınai mülkiyet hukuku uzmanı. Patent, marka ve telif hakları davalarında 13 yıllık tecrübe.",
            photoBase64: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&h=400&fit=crop",
            yearsOfExperience: 13,
            educationInfo: "Bilkent Üniversitesi Hukuk Fakültesi",
            contactEmail: "elif.sahin@adaletburosu.com.tr",
            averageRating: 4.8,
            totalReviews: 15
        },
        {
            id: 8,
            fullName: "Av. Ahmet Çelik",
            barId: "Ankara/78901",
            specializationId: 7, // İdare Hukuku
            hourlyRate: 1550,
            bio: "İdare hukuku ve kamu ihaleleri konusunda 17 yıllık deneyim. Danıştay davalarında uzman.",
            photoBase64: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop",
            yearsOfExperience: 17,
            educationInfo: "Ankara Üniversitesi Hukuk Fakültesi, Doktora",
            contactEmail: "ahmet.celik@adaletburosu.com.tr",
            averageRating: 4.7,
            totalReviews: 21
        },
        {
            id: 9,
            fullName: "Av. Selin Aydın",
            barId: "İzmir/89012",
            specializationId: 8, // Vergi Hukuku
            hourlyRate: 1900,
            bio: "Vergi hukuku ve mali suçlar konusunda 14 yıllık tecrübe. Vergi ihtilafları ve davaları konusunda uzman.",
            photoBase64: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=300&h=400&fit=crop",
            yearsOfExperience: 14,
            educationInfo: "Dokuz Eylül Üniversitesi Hukuk Fakültesi",
            contactEmail: "selin.aydin@adaletburosu.com.tr",
            averageRating: 4.9,
            totalReviews: 20
        },
        {
            id: 10,
            fullName: "Av. Emre Yıldız",
            barId: "İstanbul/90123",
            specializationId: 11, // Rekabet Hukuku
            hourlyRate: 2100,
            bio: "Rekabet hukuku ve AB hukuku alanında 12 yıl. Rekabet Kurumu soruşturmalarında geniş deneyim.",
            photoBase64: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop",
            yearsOfExperience: 12,
            educationInfo: "Galatasaray Üniversitesi Hukuk Fakültesi",
            contactEmail: "emre.yildiz@adaletburosu.com.tr",
            averageRating: 4.8,
            totalReviews: 16
        },
        {
    id: 11, // Increment ID
    fullName: "Av. Yeni Avukat",
    barId: "Ankara/11111",
    specializationId: 6, // Choose from existing specializations
    hourlyRate: 1500,
    bio: "Detaylı biyografi...",
    photoBase64: "https://images.unsplash.com/...",
    yearsOfExperience: 10,
    educationInfo: "Üniversite Adı",
    contactEmail: "email@example.com",
    averageRating: 0,
    totalReviews: 0
}
    ];
    
    saveAttorneys(defaultAttorneys);
    return defaultAttorneys;
}

// ========================================
// STEP 3: MAIN CATEGORY CRUD OPERATIONS
// ========================================

/**
 * Loads and renders the main category management interface
 */
window.loadCategoryManagement = function() {
    const contentArea = document.getElementById('adminContent');
    const mainCategories = getMainCategories();

    let categoryRows = '';
    if (mainCategories.length === 0) {
        categoryRows = '<tr><td colspan="5" class="text-center">Henüz kategori bulunmuyor.</td></tr>';
    } else {
        categoryRows = mainCategories.map((cat, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${cat.name}</td>
                <td><small class="text-muted">${cat.description || 'Açıklama yok'}</small></td>
                <td><img src="${cat.imageUrl}" alt="${cat.name}" style="max-width: 100px; max-height: 60px; object-fit: cover; border-radius: 5px;"></td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick="editMainCategory(${cat.id})">
                        <i class="fas fa-edit"></i> Düzenle
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteMainCategory(${cat.id})">
                        <i class="fas fa-trash"></i> Sil
                    </button>
                </td>
            </tr>
        `).join('');
    }

    contentArea.innerHTML = `
        <h2 class="mb-4"><i class="fas fa-folder mr-2"></i> Ana Hukuk Kategorileri Yönetimi</h2>
        
        <button class="btn btn-success mb-3" onclick="showAddMainCategoryModal()">
            <i class="fas fa-plus mr-2"></i> Yeni Ana Kategori Ekle
        </button>

        <div class="table-responsive">
            <table class="table table-bordered table-hover">
                <thead class="thead-dark">
                    <tr>
                        <th width="50">#</th>
                        <th>Kategori Adı</th>
                        <th>Açıklama</th>
                        <th width="150">Resim</th>
                        <th width="200">İşlemler</th>
                    </tr>
                </thead>
                <tbody>
                    ${categoryRows}
                </tbody>
            </table>
        </div>

        <!-- CATEGORY MODAL -->
        <div class="modal fade" id="mainCategoryModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title" id="mainCategoryModalTitle">Yeni Ana Kategori</h5>
                        <button type="button" class="close text-white" data-dismiss="modal">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="mainCategoryForm">
                            <input type="hidden" id="mainCatId">
                            <div class="form-group">
                                <label>Kategori Adı *</label>
                                <input type="text" class="form-control" id="mainCatName" required>
                            </div>
                            <div class="form-group">
                                <label>Açıklama</label>
                                <textarea class="form-control" id="mainCatDescription" rows="2"></textarea>
                            </div>
                            <div class="form-group">
                                <label>Resim URL *</label>
                                <input type="text" class="form-control" id="mainCatImageUrl" placeholder="https://example.com/image.jpg" required>
                                <small class="form-text text-muted">Unsplash veya başka bir kaynak kullanabilirsiniz</small>
                            </div>
                            <button type="submit" class="btn btn-primary">Kaydet</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Attach form submit handler
    setTimeout(() => {
        const form = document.getElementById('mainCategoryForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                saveMainCategory();
            });
        }
    }, 100);
};

/**
 * Shows modal for adding a new main category
 */
window.showAddMainCategoryModal = function() {
    document.getElementById('mainCategoryModalTitle').textContent = 'Yeni Ana Kategori';
    document.getElementById('mainCatId').value = '';
    document.getElementById('mainCatName').value = '';
    document.getElementById('mainCatDescription').value = '';
    document.getElementById('mainCatImageUrl').value = '';
    $('#mainCategoryModal').modal('show');
};

/**
 * Loads existing category data into edit modal
 * @param {number} catId - Category ID to edit
 */
window.editMainCategory = function(catId) {
    const categories = getMainCategories();
    const category = categories.find(c => c.id === catId);
    if (category) {
        document.getElementById('mainCategoryModalTitle').textContent = 'Kategori Düzenle';
        document.getElementById('mainCatId').value = category.id;
        document.getElementById('mainCatName').value = category.name;
        document.getElementById('mainCatDescription').value = category.description || '';
        document.getElementById('mainCatImageUrl').value = category.imageUrl;
        $('#mainCategoryModal').modal('show');
    }
};

/**
 * Saves (creates or updates) a main category
 */
window.saveMainCategory = function() {
    const id = document.getElementById('mainCatId').value;
    const name = document.getElementById('mainCatName').value.trim();
    const description = document.getElementById('mainCatDescription').value.trim();
    const imageUrl = document.getElementById('mainCatImageUrl').value.trim();

    if (!name || !imageUrl) {
        alert('Lütfen tüm zorunlu alanları doldurun!');
        return;
    }

    let categories = getMainCategories();

    if (id) {
        // Update existing
        const index = categories.findIndex(c => c.id == id);
        if (index !== -1) {
            categories[index].name = name;
            categories[index].description = description;
            categories[index].imageUrl = imageUrl;
        }
    } else {
        // Add new
        const newId = categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1;
        categories.push({ id: newId, name, description, imageUrl });
    }

    saveMainCategories(categories);
    $('#mainCategoryModal').modal('hide');
    loadCategoryManagement();
    showAdminMessage('✅ Kategori başarıyla kaydedildi!', 'success');
};

/**
 * Deletes a main category (with confirmation)
 * @param {number} catId - Category ID to delete
 */
window.deleteMainCategory = function(catId) {
    if (confirm('Bu kategoriyi silmek istediğinizden emin misiniz? İlgili tüm uzmanlık alanları ve avukatlar da etkilenecektir.')) {
        let categories = getMainCategories();
        categories = categories.filter(c => c.id !== catId);
        saveMainCategories(categories);
        
        // Also delete related specializations
        let specializations = getSubCategories();
        const deletedSpecs = specializations.filter(s => s.mainCategoryId === catId).map(s => s.id);
        specializations = specializations.filter(s => s.mainCategoryId !== catId);
        saveSubCategories(specializations);
        
        // Delete attorneys in those specializations
        let attorneys = getAttorneys();
        attorneys = attorneys.filter(a => !deletedSpecs.includes(a.specializationId));
        saveAttorneys(attorneys);
        
        loadCategoryManagement();
        showAdminMessage('✅ Kategori ve ilgili tüm veriler silindi!', 'success');
    }
};

// ========================================
// STEP 4: SPECIALIZATION (SUB-CATEGORY) CRUD
// ========================================

/**
 * Loads and renders the specialization management interface
 */
window.loadSubCategoryManagement = function() {
    const contentArea = document.getElementById('adminContent');
    const specializations = getSubCategories();
    const mainCategories = getMainCategories();

    let specRows = '';
    if (specializations.length === 0) {
        specRows = '<tr><td colspan="4" class="text-center">Henüz uzmanlık alanı bulunmuyor.</td></tr>';
    } else {
        specRows = specializations.map((spec, index) => {
            const mainCat = mainCategories.find(m => m.id === spec.mainCategoryId);
            return `
                <tr>
                    <td>${index + 1}</td>
                    <td>${spec.name}</td>
                    <td>${mainCat ? mainCat.name : 'Bilinmiyor'}</td>
                    <td>
                        <button class="btn btn-sm btn-warning" onclick="editSpecialization(${spec.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteSpecialization(${spec.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    contentArea.innerHTML = `
        <h2 class="mb-4"><i class="fas fa-folder-open mr-2"></i> Hukuk Uzmanlık Alanları Yönetimi</h2>
        
        <button class="btn btn-success mb-3" onclick="showAddSpecializationModal()">
            <i class="fas fa-plus mr-2"></i> Yeni Uzmanlık Alanı Ekle
        </button>

        <div class="table-responsive">
            <table class="table table-bordered table-hover">
                <thead class="thead-dark">
                    <tr>
                        <th width="50">#</th>
                        <th>Uzmanlık Alanı</th>
                        <th>Ana Kategori</th>
                        <th width="200">İşlemler</th>
                    </tr>
                </thead>
                <tbody>
                    ${specRows}
                </tbody>
            </table>
        </div>

        <!-- SPECIALIZATION MODAL -->
        <div class="modal fade" id="specializationModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title" id="specializationModalTitle">Yeni Uzmanlık Alanı</h5>
                        <button type="button" class="close text-white" data-dismiss="modal">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="specializationForm">
                            <input type="hidden" id="specId">
                            <div class="form-group">
                                <label>Ana Kategori Seçin *</label>
                                <select class="form-control" id="specMainId" required>
                                    <option value="">Seçiniz...</option>
                                    ${mainCategories.map(m => `<option value="${m.id}">${m.name}</option>`).join('')}
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Uzmanlık Alanı Adı *</label>
                                <input type="text" class="form-control" id="specName" required>
                            </div>
                            <button type="submit" class="btn btn-primary">Kaydet</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    setTimeout(() => {
        const form = document.getElementById('specializationForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                saveSpecialization();
            });
        }
    }, 100);
};

/**
 * Shows modal for adding new specialization
 */
window.showAddSpecializationModal = function() {
    document.getElementById('specializationModalTitle').textContent = 'Yeni Uzmanlık Alanı';
    document.getElementById('specId').value = '';
    document.getElementById('specName').value = '';
    document.getElementById('specMainId').value = '';
    $('#specializationModal').modal('show');
};

/**
 * Loads existing specialization for editing
 * @param {number} specId - Specialization ID
 */
window.editSpecialization = function(specId) {
    const specializations = getSubCategories();
    const spec = specializations.find(s => s.id === specId);
    if (spec) {
        document.getElementById('specializationModalTitle').textContent = 'Uzmanlık Alanı Düzenle';
        document.getElementById('specId').value = spec.id;
        document.getElementById('specName').value = spec.name;
        document.getElementById('specMainId').value = spec.mainCategoryId;
        $('#specializationModal').modal('show');
    }
};

/**
 * Saves (creates or updates) a specialization
 */
window.saveSpecialization = function() {
    const id = document.getElementById('specId').value;
    const name = document.getElementById('specName').value.trim();
    const mainCategoryId = parseInt(document.getElementById('specMainId').value);

    if (!name || !mainCategoryId) {
        alert('Lütfen tüm alanları doldurun!');
        return;
    }

    let specializations = getSubCategories();

    if (id) {
        const index = specializations.findIndex(s => s.id == id);
        if (index !== -1) {
            specializations[index].name = name;
            specializations[index].mainCategoryId = mainCategoryId;
        }
    } else {
        const newId = specializations.length > 0 ? Math.max(...specializations.map(s => s.id)) + 1 : 1;
        specializations.push({ id: newId, name, mainCategoryId });
    }

    saveSubCategories(specializations);
    $('#specializationModal').modal('hide');
    loadSubCategoryManagement();
    showAdminMessage('✅ Uzmanlık alanı başarıyla kaydedildi!', 'success');
};

/**
 * Deletes a specialization
 * @param {number} specId - Specialization ID to delete
 */
window.deleteSpecialization = function(specId) {
    if (confirm('Bu uzmanlık alanını silmek istediğinizden emin misiniz? İlgili tüm avukatlar etkilenecektir.')) {
        let specializations = getSubCategories();
        specializations = specializations.filter(s => s.id !== specId);
        saveSubCategories(specializations);
        
        // Delete attorneys with this specialization
        let attorneys = getAttorneys();
        attorneys = attorneys.filter(a => a.specializationId !== specId);
        saveAttorneys(attorneys);
        
        loadSubCategoryManagement();
        showAdminMessage('✅ Uzmanlık alanı silindi!', 'success');
    }
};

// ========================================
// CONTINUED IN NEXT FILE (Part 2)
// Attorney CRUD Operations & Reviews
// ========================================