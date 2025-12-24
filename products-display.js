// ========================================
// PRODUCT DISPLAY SYSTEM - PHASE 4
// Steps 21-25: Dynamic Filtering, Views, Sorting, Pagination
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // ========================================
    // STATE MANAGEMENT
    // ========================================
    
    let currentView = 'grid'; // 'grid', 'list', 'table'
    let currentPage = 1;
    let itemsPerPage = 6;
    let currentSort = 'name-asc';
    let selectedMainCategory = null;
    let selectedSubCategory = null;
    let filteredProducts = [];

    // ========================================
    // DATA FETCHING
    // ========================================

    function getMainCategories() {
        const catsJson = localStorage.getItem('mainCategories');
        return catsJson ? JSON.parse(catsJson) : [];
    }

    function getSubCategories() {
        const subsJson = localStorage.getItem('subCategories');
        return subsJson ? JSON.parse(subsJson) : [];
    }

    function getProducts() {
        const prodsJson = localStorage.getItem('products');
        return prodsJson ? JSON.parse(prodsJson) : [];
    }

    // ========================================
    // STEP 21: CATEGORY ACCORDION UI
    // ========================================

    function loadCategories() {
        const mainCategories = getMainCategories();
        const subCategories = getSubCategories();
        const accordion = document.getElementById('categoryAccordion');

        if (mainCategories.length === 0) {
            accordion.innerHTML = '<p class="text-muted">Henüz kategori bulunmuyor.</p>';
            return;
        }

        let html = `
            <div class="category-item ${!selectedMainCategory ? 'active' : ''}" onclick="selectMainCategory(null)">
                <i class="fas fa-th-large mr-2"></i> Tüm Ürünler
            </div>
        `;

        mainCategories.forEach(mainCat => {
            const subs = subCategories.filter(s => s.mainCategoryId === mainCat.id);
            const isActive = selectedMainCategory === mainCat.id;
            
            html += `
                <div class="category-item ${isActive ? 'active' : ''}" onclick="selectMainCategory(${mainCat.id})">
                    <i class="fas fa-folder mr-2"></i> ${mainCat.name}
                    ${subs.length > 0 ? '<i class="fas fa-chevron-down float-right"></i>' : ''}
                </div>
            `;

            if (subs.length > 0) {
                html += `<div class="subcategory-list ${isActive ? 'show' : ''}" id="sub-${mainCat.id}">`;
                subs.forEach(sub => {
                    const isSubActive = selectedSubCategory === sub.id;
                    html += `
                        <div class="subcategory-item ${isSubActive ? 'active' : ''}" onclick="selectSubCategory(${sub.id})">
                            <i class="fas fa-tag mr-2"></i> ${sub.name}
                        </div>
                    `;
                });
                html += `</div>`;
            }
        });

        accordion.innerHTML = html;
    }

    // ========================================
    // STEP 22: DYNAMIC FILTERING ENGINE
    // ========================================

    window.selectMainCategory = function(categoryId) {
        selectedMainCategory = categoryId;
        selectedSubCategory = null;
        currentPage = 1;
        filterProducts();
        loadCategories();
    };

    window.selectSubCategory = function(subCategoryId) {
        selectedSubCategory = subCategoryId;
        currentPage = 1;
        filterProducts();
        loadCategories();
    };

    function filterProducts() {
        const allProducts = getProducts();
        const subCategories = getSubCategories();

        if (!selectedMainCategory && !selectedSubCategory) {
            filteredProducts = allProducts;
        } else if (selectedSubCategory) {
            filteredProducts = allProducts.filter(p => p.subCategoryId === selectedSubCategory);
        } else if (selectedMainCategory) {
            const subCatIds = subCategories
                .filter(s => s.mainCategoryId === selectedMainCategory)
                .map(s => s.id);
            filteredProducts = allProducts.filter(p => subCatIds.includes(p.subCategoryId));
        }

        sortProducts();
    }

    // ========================================
    // STEP 24: TABLE SORTING
    // ========================================

    function sortProducts() {
        const [field, order] = currentSort.split('-');

        filteredProducts.sort((a, b) => {
            let aVal = a[field];
            let bVal = b[field];

            if (field === 'name') {
                aVal = aVal.toLowerCase();
                bVal = bVal.toLowerCase();
            }

            if (order === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        renderProducts();
    }

    document.getElementById('sortSelect').addEventListener('change', (e) => {
        currentSort = e.target.value;
        sortProducts();
    });

    // ========================================
    // STEP 23: VIEW SWITCHING (Grid/List/Table)
    // ========================================

    document.getElementById('gridViewBtn').addEventListener('click', () => {
        currentView = 'grid';
        updateViewButtons();
        renderProducts();
    });

    document.getElementById('listViewBtn').addEventListener('click', () => {
        currentView = 'list';
        updateViewButtons();
        renderProducts();
    });

    document.getElementById('tableViewBtn').addEventListener('click', () => {
        currentView = 'table';
        updateViewButtons();
        renderProducts();
    });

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
    // PRODUCT RENDERING
    // ========================================

    function renderProducts() {
        const container = document.getElementById('productsContainer');
        const mainCategories = getMainCategories();
        const subCategories = getSubCategories();
        
        // STEP 25: Pagination
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const productsToShow = filteredProducts.slice(startIndex, endIndex);

        if (productsToShow.length === 0) {
            container.innerHTML = `
                <div class="alert alert-info text-center">
                    <i class="fas fa-info-circle fa-3x mb-3"></i>
                    <h5>Ürün Bulunamadı</h5>
                    <p>Bu kategoride henüz ürün bulunmamaktadır.</p>
                </div>
            `;
            renderPagination();
            return;
        }

        if (currentView === 'grid') {
            renderGridView(productsToShow, subCategories, mainCategories);
        } else if (currentView === 'list') {
            renderListView(productsToShow, subCategories, mainCategories);
        } else {
            renderTableView(productsToShow, subCategories, mainCategories);
        }

        renderPagination();
    }

    function renderGridView(products, subCategories, mainCategories) {
        const container = document.getElementById('productsContainer');
        let html = '<div class="row">';

        products.forEach(product => {
            const subCat = subCategories.find(s => s.id === product.subCategoryId);
            const mainCat = mainCategories.find(m => m.id === (subCat ? subCat.mainCategoryId : 0));

            html += `
                <div class="col-md-4">
                    <div class="product-card">
                        <img src="${product.imageUrl}" alt="${product.name}">
                        <h5 class="mt-3">${product.name}</h5>
                        <p class="text-muted small">${mainCat ? mainCat.name : ''} / ${subCat ? subCat.name : ''}</p>
                        <p class="text-truncate">${product.description}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <h4 class="text-primary mb-0">${product.price} ₺</h4>
                            <span class="badge badge-info">Stok: ${product.stock}</span>
                        </div>
                        <button class="btn btn-primary btn-block mt-3" onclick="viewProductDetail(${product.id})">
                            <i class="fas fa-eye mr-2"></i> Detay
                        </button>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;
    }

    function renderListView(products, subCategories, mainCategories) {
        const container = document.getElementById('productsContainer');
        let html = '';

        products.forEach(product => {
            const subCat = subCategories.find(s => s.id === product.subCategoryId);
            const mainCat = mainCategories.find(m => m.id === (subCat ? subCat.mainCategoryId : 0));

            html += `
                <div class="product-list-item">
                    <img src="${product.imageUrl}" alt="${product.name}">
                    <div class="flex-grow-1">
                        <h5>${product.name}</h5>
                        <p class="text-muted small mb-1">${mainCat ? mainCat.name : ''} / ${subCat ? subCat.name : ''}</p>
                        <p class="mb-2">${product.description}</p>
                        <div class="d-flex align-items-center">
                            <h4 class="text-primary mb-0 mr-3">${product.price} ₺</h4>
                            <span class="badge badge-info mr-3">Stok: ${product.stock}</span>
                            <button class="btn btn-sm btn-primary" onclick="viewProductDetail(${product.id})">
                                <i class="fas fa-eye mr-1"></i> Detay
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    }

    function renderTableView(products, subCategories, mainCategories) {
        const container = document.getElementById('productsContainer');
        let html = `
            <table class="table table-bordered table-hover product-table">
                <thead>
                    <tr>
                        <th onclick="sortByColumn('name')">
                            Ürün Adı <i class="fas fa-sort sort-icon"></i>
                        </th>
                        <th onclick="sortByColumn('price')">
                            Fiyat <i class="fas fa-sort sort-icon"></i>
                        </th>
                        <th onclick="sortByColumn('stock')">
                            Stok <i class="fas fa-sort sort-icon"></i>
                        </th>
                        <th>Kategori</th>
                        <th>İşlem</th>
                    </tr>
                </thead>
                <tbody>
        `;

        products.forEach(product => {
            const subCat = subCategories.find(s => s.id === product.subCategoryId);
            const mainCat = mainCategories.find(m => m.id === (subCat ? subCat.mainCategoryId : 0));

            html += `
                <tr>
                    <td>
                        <img src="${product.imageUrl}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px; margin-right: 10px;">
                        ${product.name}
                    </td>
                    <td><strong>${product.price} ₺</strong></td>
                    <td><span class="badge badge-${product.stock > 10 ? 'success' : 'warning'}">${product.stock}</span></td>
                    <td>${mainCat ? mainCat.name : ''} / ${subCat ? subCat.name : ''}</td>
                    <td>
                        <button class="btn btn-sm btn-info" onclick="viewProductDetail(${product.id})">
                            <i class="fas fa-eye"></i>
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

    window.sortByColumn = function(column) {
        const [currentField, currentOrder] = currentSort.split('-');
        
        if (currentField === column) {
            currentSort = `${column}-${currentOrder === 'asc' ? 'desc' : 'asc'}`;
        } else {
            currentSort = `${column}-asc`;
        }
        
        document.getElementById('sortSelect').value = currentSort;
        sortProducts();
    };

    // ========================================
    // STEP 25: PAGINATION
    // ========================================

    function renderPagination() {
        const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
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
            if (startPage > 2) {
                html += `<span>...</span>`;
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            html += `
                <button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">
                    ${i}
                </button>
            `;
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                html += `<span>...</span>`;
            }
            html += `<button onclick="changePage(${totalPages})">${totalPages}</button>`;
        }

        html += `
            <button ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">
                Sonraki <i class="fas fa-chevron-right"></i>
            </button>
        `;

        paginationContainer.innerHTML = html;
    }

    window.changePage = function(page) {
        currentPage = page;
        renderProducts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // ========================================
    // PRODUCT DETAIL VIEW
    // ========================================

    window.viewProductDetail = function(productId) {
        const products = getProducts();
        const subCategories = getSubCategories();
        const mainCategories = getMainCategories();
        const product = products.find(p => p.id === productId);

        if (!product) return;

        const subCat = subCategories.find(s => s.id === product.subCategoryId);
        const mainCat = mainCategories.find(m => m.id === (subCat ? subCat.mainCategoryId : 0));

        const modalHTML = `
            <div class="modal fade" id="productDetailModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${product.name}</h5>
                            <button type="button" class="close" data-dismiss="modal">&times;</button>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-md-6">
                                    <img src="${product.imageUrl}" alt="${product.name}" class="img-fluid rounded">
                                </div>
                                <div class="col-md-6">
                                    <h4 class="text-primary">${product.price} ₺</h4>
                                    <p class="text-muted">${mainCat ? mainCat.name : ''} / ${subCat ? subCat.name : ''}</p>
                                    <hr>
                                    <h6>Açıklama:</h6>
                                    <p>${product.description}</p>
                                    <hr>
                                    <p><strong>Stok Durumu:</strong> 
                                        <span class="badge badge-${product.stock > 10 ? 'success' : 'warning'}">
                                            ${product.stock} adet
                                        </span>
                                    </p>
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
        const existingModal = document.getElementById('productDetailModal');
        if (existingModal) existingModal.remove();

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        $('#productDetailModal').modal('show');
    };

    // ========================================
    // INITIALIZATION
    // ========================================

    loadCategories();
    filterProducts();
});