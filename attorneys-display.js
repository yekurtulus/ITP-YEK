// ========================================
// ATTORNEY MARKETPLACE DISPLAY SYSTEM
// Public-Facing Interface with Filtering, Sorting & Reviews
// English Comments | Turkish UI
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // ========================================
    // STATE MANAGEMENT
    // ========================================
    
    let currentView = 'grid'; // 'grid', 'list', 'table'
    let currentPage = 1;
    let itemsPerPage = 6;
    let currentSort = 'rating-desc'; // rating-desc, rating-asc, price-asc, price-desc, reviews-desc, name-asc
    let selectedMainCategory = null;
    let selectedSpecialization = null;
    let filteredAttorneys = [];

    // ========================================
    // DATA FETCHING FUNCTIONS
    // ========================================

    /**
     * Gets main legal categories from localStorage
     * @returns {Array} Main categories array
     */
    function getMainCategories() {
        const catsJson = localStorage.getItem('mainLegalCategories');
        return catsJson ? JSON.parse(catsJson) : [];
    }

    /**
     * Gets legal specializations from localStorage
     * @returns {Array} Specializations array
     */
    function getSpecializations() {
        const specsJson = localStorage.getItem('legalSpecializations');
        return specsJson ? JSON.parse(specsJson) : [];
    }

    /**
     * Gets attorney profiles from localStorage
     * @returns {Array} Attorneys array
     */
    function getAttorneys() {
        const attrsJson = localStorage.getItem('attorneyProfiles');
        return attrsJson ? JSON.parse(attrsJson) : [];
    }

    /**
     * Gets reviews from localStorage
     * @returns {Array} Reviews array
     */
    function getReviews() {
        const reviewsJson = localStorage.getItem('attorneyReviews');
        return reviewsJson ? JSON.parse(reviewsJson) : [];
    }

    // ========================================
    // CATEGORY SIDEBAR RENDERING
    // ========================================

    /**
     * Loads and renders the category filter sidebar
     */
    function loadCategories() {
        const mainCategories = getMainCategories();
        const specializations = getSpecializations();
        const accordion = document.getElementById('categoryAccordion');

        if (mainCategories.length === 0) {
            accordion.innerHTML = '<p class="text-muted">Kategori bulunmuyor.</p>';
            return;
        }

        let html = `
            <div class="category-item ${!selectedMainCategory ? 'active' : ''}" onclick="selectMainCategory(null)">
                <i class="fas fa-th-large mr-2"></i> Tüm Avukatlar
            </div>
        `;

        mainCategories.forEach(mainCat => {
            const specs = specializations.filter(s => s.mainCategoryId === mainCat.id);
            const isActive = selectedMainCategory === mainCat.id;
            
            html += `
                <div class="category-item ${isActive ? 'active' : ''}" onclick="selectMainCategory(${mainCat.id})" style="cursor: pointer;">
                    <i class="fas fa-folder mr-2"></i> ${mainCat.name}
                    ${specs.length > 0 ? '<i class="fas fa-chevron-down float-right"></i>' : ''}
                </div>
            `;

            if (specs.length > 0) {
                html += `<div class="subcategory-list ${isActive ? 'show' : ''}" id="sub-${mainCat.id}">`;
                specs.forEach(spec => {
                    const isSpecActive = selectedSpecialization === spec.id;
                    html += `
                        <div class="subcategory-item ${isSpecActive ? 'active' : ''}" onclick="selectSpecialization(${spec.id})" style="cursor: pointer;">
                            <i class="fas fa-tag mr-2"></i> ${spec.name}
                        </div>
                    `;
                });
                html += `</div>`;
            }
        });

        accordion.innerHTML = html;
    }

    /**
     * Handles main category selection
     * @param {number|null} categoryId - Category ID or null for all
     */
    window.selectMainCategory = function(categoryId) {
        selectedMainCategory = categoryId;
        selectedSpecialization = null;
        currentPage = 1;
        filterAttorneys();
        loadCategories();
    };

    /**
     * Handles specialization selection
     * @param {number} specializationId - Specialization ID
     */
    window.selectSpecialization = function(specializationId) {
        selectedSpecialization = specializationId;
        currentPage = 1;
        filterAttorneys();
        loadCategories();
    };

    // ========================================
    // FILTERING & SORTING ENGINE
    // ========================================

    /**
     * Filters attorneys based on selected categories
     */
    function filterAttorneys() {
        const allAttorneys = getAttorneys();
        const specializations = getSpecializations();

        if (!selectedMainCategory && !selectedSpecialization) {
            filteredAttorneys = allAttorneys;
        } else if (selectedSpecialization) {
            filteredAttorneys = allAttorneys.filter(a => a.specializationId === selectedSpecialization);
        } else if (selectedMainCategory) {
            const specIds = specializations
                .filter(s => s.mainCategoryId === selectedMainCategory)
                .map(s => s.id);
            filteredAttorneys = allAttorneys.filter(a => specIds.includes(a.specializationId));
        }

        sortAttorneys();
    }

    /**
     * Sorts attorneys based on current sort criteria
     */
    function sortAttorneys() {
        const [field, order] = currentSort.split('-');

        filteredAttorneys.sort((a, b) => {
            let aVal, bVal;

            switch(field) {
                case 'rating':
                    aVal = a.averageRating;
                    bVal = b.averageRating;
                    break;
                case 'price':
                    aVal = a.hourlyRate;
                    bVal = b.hourlyRate;
                    break;
                case 'reviews':
                    aVal = a.totalReviews;
                    bVal = b.totalReviews;
                    break;
                case 'name':
                    aVal = a.fullName.toLowerCase();
                    bVal = b.fullName.toLowerCase();
                    break;
                case 'experience':
                    aVal = a.yearsOfExperience;
                    bVal = b.yearsOfExperience;
                    break;
                default:
                    return 0;
            }

            if (order === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        renderAttorneys();
    }

    // Sort dropdown handler
    document.getElementById('sortSelect').addEventListener('change', (e) => {
        currentSort = e.target.value;
        sortAttorneys();
    });

    // ========================================
    // VIEW SWITCHING
    // ========================================

    document.getElementById('gridViewBtn').addEventListener('click', () => {
        currentView = 'grid';
        updateViewButtons();
        renderAttorneys();
    });

    document.getElementById('listViewBtn').addEventListener('click', () => {
        currentView = 'list';
        updateViewButtons();
        renderAttorneys();
    });

    document.getElementById('tableViewBtn').addEventListener('click', () => {
        currentView = 'table';
        updateViewButtons();
        renderAttorneys();
    });

    /**
     * Updates active state of view toggle buttons
     */
    function updateViewButtons() {
        document.getElementById('gridViewBtn').classList.remove('active');
        document.getElementById('listViewBtn').classList.remove('active');
        document.getElementById('tableViewBtn').classList.remove('active');
        
        if (currentView === 'grid') {
            document.getElementById('gridViewBtn').classList.add('active');
        } else if (currentView === 'list') {
            document.getElementById('listViewBtn').classList.add('active');
        } else {
            document.getElementById('tableViewBtn').classList.add('active');
        }
    }

    // ========================================
    // RENDERING FUNCTIONS
    // ========================================

    /**
     * Main rendering function - dispatches to appropriate view
     */
    function renderAttorneys() {
        const container = document.getElementById('attorneysContainer');
        const specializations = getSpecializations();
        const mainCategories = getMainCategories();
        
        // Pagination
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const attorneysToShow = filteredAttorneys.slice(startIndex, endIndex);

        if (attorneysToShow.length === 0) {
            container.innerHTML = `
                <div class="alert alert-info text-center">
                    <i class="fas fa-info-circle fa-3x mb-3"></i>
                    <h5>Avukat Bulunamadı</h5>
                    <p>Bu kategoride henüz avukat profili bulunmamaktadır.</p>
                </div>
            `;
            renderPagination();
            return;
        }

        if (currentView === 'grid') {
            renderGridView(attorneysToShow, specializations, mainCategories);
        } else if (currentView === 'list') {
            renderListView(attorneysToShow, specializations, mainCategories);
        } else {
            renderTableView(attorneysToShow, specializations, mainCategories);
        }

        renderPagination();
    }

    /**
     * Renders attorneys in grid/card view
     */
    function renderGridView(attorneys, specializations, mainCategories) {
        const container = document.getElementById('attorneysContainer');
        let html = '<div class="row">';

        attorneys.forEach(attorney => {
            const spec = specializations.find(s => s.id === attorney.specializationId);
            const mainCat = mainCategories.find(m => m.id === (spec ? spec.mainCategoryId : 0));

            html += `
                <div class="col-md-4 mb-4">
                    <div class="attorney-card">
                        <div class="text-center">
                            <img src="${attorney.photoBase64}" alt="${attorney.fullName}" 
                                 style="width: 150px; height: 150px; object-fit: cover; border-radius: 50%; border: 4px solid #ddd;">
                            <h5 class="mt-3 mb-1">${attorney.fullName}</h5>
                            <p class="text-muted small mb-2">${attorney.barId}</p>
                            <div class="mb-2">
                                ${generateStarRating(attorney.averageRating)}
                                <small class="text-muted">(${attorney.totalReviews})</small>
                            </div>
                            <span class="badge badge-primary">${spec ? spec.name : '-'}</span>
                        </div>
                        <hr>
                        <p class="text-truncate-3 small">${attorney.bio}</p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <div>
                                <strong class="text-primary">${attorney.hourlyRate} ₺</strong>
                                <small class="text-muted">/saat</small>
                            </div>
                            <small class="text-muted">${attorney.yearsOfExperience} yıl tecrübe</small>
                        </div>
                        <button class="btn btn-primary btn-block mt-3" onclick="viewAttorneyPublicProfile(${attorney.id})">
                            <i class="fas fa-user-tie mr-2"></i> Profili Görüntüle
                        </button>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;
    }

    /**
     * Renders attorneys in list view
     */
    function renderListView(attorneys, specializations, mainCategories) {
        const container = document.getElementById('attorneysContainer');
        let html = '';

        attorneys.forEach(attorney => {
            const spec = specializations.find(s => s.id === attorney.specializationId);
            const mainCat = mainCategories.find(m => m.id === (spec ? spec.mainCategoryId : 0));

            html += `
                <div class="attorney-list-item">
                    <img src="${attorney.photoBase64}" alt="${attorney.fullName}">
                    <div class="flex-grow-1">
                        <div class="d-flex justify-content-between align-items-start">
                            <div>
                                <h5 class="mb-1">${attorney.fullName}</h5>
                                <p class="text-muted small mb-1">${attorney.barId} | ${spec ? spec.name : '-'}</p>
                                <div class="mb-2">
                                    ${generateStarRating(attorney.averageRating)}
                                    <small class="text-muted">(${attorney.totalReviews} değerlendirme)</small>
                                </div>
                            </div>
                            <div class="text-right">
                                <h4 class="text-primary mb-0">${attorney.hourlyRate} ₺<small>/saat</small></h4>
                                <small class="text-muted">${attorney.yearsOfExperience} yıl</small>
                            </div>
                        </div>
                        <p class="mb-2 small">${attorney.bio.substring(0, 150)}${attorney.bio.length > 150 ? '...' : ''}</p>
                        <button class="btn btn-sm btn-primary" onclick="viewAttorneyPublicProfile(${attorney.id})">
                            <i class="fas fa-eye mr-1"></i> Detaylı Profil
                        </button>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    }

    /**
     * Renders attorneys in table view
     */
    function renderTableView(attorneys, specializations, mainCategories) {
        const container = document.getElementById('attorneysContainer');
        let html = `
            <table class="table table-bordered table-hover attorney-table">
                <thead>
                    <tr>
                        <th onclick="sortByColumn('name')" style="cursor: pointer;">
                            Avukat <i class="fas fa-sort sort-icon"></i>
                        </th>
                        <th onclick="sortByColumn('rating')" style="cursor: pointer;">
                            Puan <i class="fas fa-sort sort-icon"></i>
                        </th>
                        <th onclick="sortByColumn('price')" style="cursor: pointer;">
                            Ücret <i class="fas fa-sort sort-icon"></i>
                        </th>
                        <th onclick="sortByColumn('experience')" style="cursor: pointer;">
                            Tecrübe <i class="fas fa-sort sort-icon"></i>
                        </th>
                        <th>Uzmanlık</th>
                        <th width="150">İşlem</th>
                    </tr>
                </thead>
                <tbody>
        `;

        attorneys.forEach(attorney => {
            const spec = specializations.find(s => s.id === attorney.specializationId);

            html += `
                <tr>
                    <td>
                        <div class="d-flex align-items-center">
                            <img src="${attorney.photoBase64}" alt="${attorney.fullName}" 
                                 style="width: 50px; height: 50px; object-fit: cover; border-radius: 50%; margin-right: 10px;">
                            <div>
                                <strong>${attorney.fullName}</strong><br>
                                <small class="text-muted">${attorney.barId}</small>
                            </div>
                        </div>
                    </td>
                    <td class="text-center">
                        ${generateStarRating(attorney.averageRating)}<br>
                        <small class="text-muted">${attorney.averageRating.toFixed(1)} (${attorney.totalReviews})</small>
                    </td>
                    <td><strong>${attorney.hourlyRate} ₺</strong>/saat</td>
                    <td>${attorney.yearsOfExperience} yıl</td>
                    <td>${spec ? spec.name : '-'}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="viewAttorneyPublicProfile(${attorney.id})">
                            <i class="fas fa-eye"></i> Görüntüle
                        </button>
                    </td>
                </tr>
            `;
        });

        html += `
                </tbody>
            </table>
        `;

        container.innerHTML = html;
    }

    /**
     * Column sorting handler for table view
     */
    window.sortByColumn = function(column) {
        const [currentField, currentOrder] = currentSort.split('-');
        
        if (currentField === column) {
            currentSort = `${column}-${currentOrder === 'asc' ? 'desc' : 'asc'}`;
        } else {
            currentSort = `${column}-desc`;
        }
        
        document.getElementById('sortSelect').value = currentSort;
        sortAttorneys();
    };

    /**
     * Generates star rating HTML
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

    // ========================================
    // PAGINATION
    // ========================================

    /**
     * Renders pagination controls
     */
    function renderPagination() {
        const totalPages = Math.ceil(filteredAttorneys.length / itemsPerPage);
        const paginationContainer = document.getElementById('paginationContainer');

        if (totalPages <= 1) {
            paginationContainer.innerHTML = '';
            return;
        }

        let html = `
            <button ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">
                <i class="fas fa-chevron-left"></i> Önceki
            </button>
        `;

        const maxButtons = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxButtons / 2));
        let endPage = Math.min(totalPages, startPage + maxButtons - 1);

        if (endPage - startPage < maxButtons - 1) {
            startPage = Math.max(1, endPage - maxButtons + 1);
        }

        if (startPage > 1) {
            html += `<button onclick="changePage(1)">1</button>`;
            if (startPage > 2) html += `<span>...</span>`;
        }

        for (let i = startPage; i <= endPage; i++) {
            html += `<button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) html += `<span>...</span>`;
            html += `<button onclick="changePage(${totalPages})">${totalPages}</button>`;
        }

        html += `
            <button ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
                Sonraki <i class="fas fa-chevron-right"></i>
            </button>
        `;

        paginationContainer.innerHTML = html;
    }

    /**
     * Changes current page
     */
    window.changePage = function(page) {
        currentPage = page;
        renderAttorneys();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // ========================================
    // PUBLIC ATTORNEY PROFILE VIEWER
    // ========================================

    /**
     * Displays detailed attorney profile with reviews
     */
    window.viewAttorneyPublicProfile = function(attorneyId) {
        const attorneys = getAttorneys();
        const specializations = getSpecializations();
        const mainCategories = getMainCategories();
        const attorney = attorneys.find(a => a.id === attorneyId);

        if (!attorney) return;

        const spec = specializations.find(s => s.id === attorney.specializationId);
        const mainCat = mainCategories.find(m => m.id === (spec ? spec.mainCategoryId : 0));
        const reviews = getReviews().filter(r => r.attorneyId === attorneyId);

        let reviewsHTML = '';
        if (reviews.length > 0) {
            reviewsHTML = reviews.map(review => `
                <div class="card mb-3">
                    <div class="card-body">
                        <div class="d-flex justify-content-between">
                            <div>
                                <h6 class="mb-1">${review.clientName}</h6>
                                <small class="text-muted">${review.date}</small>
                            </div>
                            <div>${generateStarRating(review.rating)}</div>
                        </div>
                        <p class="mb-0 mt-2">${review.comment}</p>
                    </div>
                </div>
            `).join('');
        } else {
            reviewsHTML = '<p class="text-muted text-center py-4">Henüz değerlendirme yapılmamış.</p>';
        }

        const modalHTML = `
            <div class="modal fade" id="attorneyProfileModal" tabindex="-1">
                <div class="modal-dialog modal-xl">
                    <div class="modal-content">
                        <div class="modal-header bg-primary text-white">
                            <h5 class="modal-title">Avukat Profili</h5>
                            <button type="button" class="close text-white" data-dismiss="modal">&times;</button>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-md-4 text-center">
                                    <img src="${attorney.photoBase64}" alt="${attorney.fullName}" 
                                         class="img-fluid rounded mb-3" style="max-width: 250px; border: 4px solid #ddd;">
                                    <h4>${attorney.fullName}</h4>
                                    <p class="text-muted">${attorney.barId}</p>
                                    <div class="mb-3">
                                        ${generateStarRating(attorney.averageRating)}
                                        <div class="text-muted">${attorney.averageRating.toFixed(1)} / 5.0</div>
                                        <small class="text-muted">${attorney.totalReviews} değerlendirme</small>
                                    </div>
                                    <div class="alert alert-primary">
                                        <h3 class="mb-0">${attorney.hourlyRate} ₺</h3>
                                        <small>Saatlik Danışmanlık Ücreti</small>
                                    </div>
                                    <button class="btn btn-success btn-block" onclick="bookAppointmentWith(${attorney.id})">
                                        <i class="fas fa-calendar-plus mr-2"></i> Randevu Al
                                    </button>
                                </div>
                                <div class="col-md-8">
                                    <h5 class="border-bottom pb-2 mb-3">Profil Bilgileri</h5>
                                    <div class="row mb-3">
                                        <div class="col-md-6">
                                            <p><strong>Uzmanlık Alanı:</strong><br>${spec ? spec.name : '-'}</p>
                                            <p><strong>Ana Kategori:</strong><br>${mainCat ? mainCat.name : '-'}</p>
                                        </div>
                                        <div class="col-md-6">
                                            <p><strong>Mesleki Tecrübe:</strong><br>${attorney.yearsOfExperience} yıl</p>
                                            <p><strong>İletişim:</strong><br>${attorney.contactEmail || 'Belirtilmemiş'}</p>
                                        </div>
                                    </div>

                                    <h6 class="text-primary">Hakkında</h6>
                                    <p>${attorney.bio}</p>

                                    <h6 class="text-primary mt-3">Eğitim Bilgisi</h6>
                                    <p>${attorney.educationInfo || 'Belirtilmemiş'}</p>

                                    <h5 class="border-bottom pb-2 mt-4 mb-3">Müvekkil Değerlendirmeleri</h5>
                                    ${reviewsHTML}
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-dismiss="modal">Kapat</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Remove existing modal if any
        const existingModal = document.getElementById('attorneyProfileModal');
        if (existingModal) existingModal.remove();

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        $('#attorneyProfileModal').modal('show');
    };

    /**
     * Redirects to appointment booking with pre-selected attorney
     */
    window.bookAppointmentWith = function(attorneyId) {
        // Check if user is logged in
        const loggedIn = sessionStorage.getItem('loggedInUser');
        if (!loggedIn) {
            alert('Randevu alabilmek için lütfen giriş yapın.');
            window.location.href = 'login.html';
            return;
        }

        // Store selected attorney and redirect
        sessionStorage.setItem('selectedAttorneyId', attorneyId);
        window.location.href = 'randevu-al.html';
    };

    // ========================================
    // INITIALIZATION
    // ========================================

    loadCategories();
    filterAttorneys();
});