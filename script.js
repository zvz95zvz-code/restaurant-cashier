// البيانات الافتراضية
let meals = [
    { id: 1, name: 'برجر فاخر', price: 25, category: 'برجر', description: 'برجر لحم طازج مع الخضار' },
    { id: 2, name: 'برجر عادي', price: 15, category: 'برجر', description: 'برجر بسيط وشهي' },
    { id: 3, name: 'ساندويتش دجاج', price: 18, category: 'ساندويتش', description: 'ساندويتش دجاج مشوي' },
    { id: 4, name: 'بيتزا كبيرة', price: 35, category: 'بيتزا', description: 'بيتزا حجم كبير' },
    { id: 5, name: 'أرز بالدجاج', price: 20, category: 'أرز', description: 'أرز مع دجاج مطهو' },
    { id: 6, name: 'عصير برتقال', price: 8, category: 'مشروبات', description: 'عصير برتقال طازج' },
    { id: 7, name: 'حلويات متنوعة', price: 12, category: 'حلويات', description: 'تشكيلة من الحلويات' }
];

let currentOrder = [];
let currentCategory = 'الكل';
let nextMealId = 8;
let taxRate = 15;

// الوظائف الأساسية

// تحميل البيانات من التخزين
function loadData() {
    const savedMeals = localStorage.getItem('meals');
    const savedOrder = localStorage.getItem('currentOrder');
    const savedTaxRate = localStorage.getItem('taxRate');
    
    if (savedMeals) meals = JSON.parse(savedMeals);
    if (savedOrder) currentOrder = JSON.parse(savedOrder);
    if (savedTaxRate) taxRate = parseInt(savedTaxRate);
    
    const savedId = localStorage.getItem('nextMealId');
    if (savedId) nextMealId = parseInt(savedId);
}

// حفظ البيانات
function saveData() {
    localStorage.setItem('meals', JSON.stringify(meals));
    localStorage.setItem('currentOrder', JSON.stringify(currentOrder));
    localStorage.setItem('nextMealId', nextMealId);
    localStorage.setItem('taxRate', taxRate);
}

// تبديل التبويبات
function switchTab(tabName) {
    // إخفاء جميع التبويبات
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // إظهار التبويب المختار
    document.getElementById(tabName + '-tab').classList.add('active');
    
    // تحديث الملاح
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.closest('.nav-item').classList.add('active');
    
    // تحديث الملخص إذا كان الطلب
    if (tabName === 'orders') {
        updateOrderDisplay();
    }
}

// عرض قائمة الوجبات
function displayMenu() {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    const filteredMeals = currentCategory === 'الكل' 
        ? meals 
        : meals.filter(m => m.category === currentCategory);
    
    filteredMeals.forEach(meal => {
        const mealCard = document.createElement('div');
        mealCard.className = 'meal-card';
        
        const icons = {
            'برجر': '🍔',
            'ساندويتش': '🥪',
            'بيتزا': '🍕',
            'أرز': '🍚',
            'مشروبات': '🥤',
            'حلويات': '🍰'
        };
        
        mealCard.innerHTML = `
            <div class="meal-image">${icons[meal.category] || '🍽️'}</div>
            <div class="meal-content">
                <div class="meal-name">${meal.name}</div>
                <div class="meal-category">${meal.category}</div>
                ${meal.description ? `<div class="meal-description">${meal.description}</div>` : ''}
                <div class="meal-footer">
                    <div class="meal-price">${meal.price} ريال</div>
                    <button class="meal-btn" onclick="addToOrder(${meal.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        
        menuGrid.appendChild(mealCard);
    });
}

// البحث عن الوجبات
function searchMeals() {
    const searchText = document.getElementById('searchInput').value.toLowerCase();
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    const filteredMeals = meals.filter(meal => {
        const matchesCategory = currentCategory === 'الكل' || meal.category === currentCategory;
        const matchesSearch = meal.name.toLowerCase().includes(searchText);
        return matchesCategory && matchesSearch;
    });
    
    filteredMeals.forEach(meal => {
        const mealCard = document.createElement('div');
        mealCard.className = 'meal-card';
        
        const icons = {
            'برجر': '🍔',
            'ساندويتش': '🥪',
            'بيتزا': '🍕',
            'أرز': '🍚',
            'مشروبات': '🥤',
            'حلويات': '🍰'
        };
        
        mealCard.innerHTML = `
            <div class="meal-image">${icons[meal.category] || '🍽️'}</div>
            <div class="meal-content">
                <div class="meal-name">${meal.name}</div>
                <div class="meal-category">${meal.category}</div>
                ${meal.description ? `<div class="meal-description">${meal.description}</div>` : ''}
                <div class="meal-footer">
                    <div class="meal-price">${meal.price} ريال</div>
                    <button class="meal-btn" onclick="addToOrder(${meal.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        
        menuGrid.appendChild(mealCard);
    });
}

// فلترة حسب الفئ��
function filterCategory(category) {
    currentCategory = category;
    
    // تحديث الأزرار النشطة
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    displayMenu();
}

// إضافة إلى الطلب
function addToOrder(mealId) {
    const meal = meals.find(m => m.id === mealId);
    if (!meal) return;
    
    const existingItem = currentOrder.find(item => item.id === mealId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        currentOrder.push({
            id: meal.id,
            name: meal.name,
            price: meal.price,
            quantity: 1
        });
    }
    
    saveData();
    updateOrderDisplay();
    
    // عرض رسالة تأكيد
    showNotification(`تم إضافة ${meal.name}`);
}

// تحديث عرض الطلب
function updateOrderDisplay() {
    const orderList = document.getElementById('orderList');
    
    if (currentOrder.length === 0) {
        orderList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <p>لا توجد طلبات حالياً</p>
            </div>
        `;
        updateTotals();
        return;
    }
    
    orderList.innerHTML = '';
    
    currentOrder.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        const total = item.price * item.quantity;
        
        orderItem.innerHTML = `
            <div class="order-item-info">
                <div class="order-item-name">${item.name}</div>
                <div class="order-item-quantity">
                    الكمية: <input type="number" value="${item.quantity}" min="1" 
                    onchange="updateQuantity(${item.id}, this.value)">
                </div>
            </div>
            <div class="order-item-price">${total} ريال</div>
            <button class="order-item-remove" onclick="removeFromOrder(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        orderList.appendChild(orderItem);
    });
    
    updateTotals();
}

// تحديث الكمية
function updateQuantity(mealId, quantity) {
    quantity = parseInt(quantity);
    
    if (quantity <= 0) {
        removeFromOrder(mealId);
        return;
    }
    
    const item = currentOrder.find(o => o.id === mealId);
    if (item) {
        item.quantity = quantity;
        saveData();
        updateOrderDisplay();
    }
}

// إزالة من الطلب
function removeFromOrder(mealId) {
    currentOrder = currentOrder.filter(item => item.id !== mealId);
    saveData();
    updateOrderDisplay();
}

// تحديث الإجماليات
function updateTotals() {
    const subtotal = currentOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = (subtotal * taxRate) / 100;
    const total = subtotal + tax;
    
    document.getElementById('itemCount').textContent = currentOrder.length;
    document.getElementById('subtotalDisplay').textContent = subtotal.toFixed(2) + ' ريال';
    document.getElementById('taxDisplay').textContent = tax.toFixed(2) + ' ريال';
    document.getElementById('totalDisplay').textContent = total.toFixed(2) + ' ريال';
}

// النوافذ المنبثقة

// فتح نافذة إضافة وجبة
function openAddModal() {
    document.getElementById('addMealModal').classList.add('active');
}

// إغلاق النافذة
function closeAddModal() {
    document.getElementById('addMealModal').classList.remove('active');
    document.getElementById('addMealForm').reset();
}

// إضافة وجبة جديدة
document.addEventListener('DOMContentLoaded', function() {
    const addMealForm = document.getElementById('addMealForm');
    if (addMealForm) {
        addMealForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('mealName').value.trim();
            const price = parseFloat(document.getElementById('mealPrice').value);
            const category = document.getElementById('mealCategory').value;
            const description = document.getElementById('mealDescription').value.trim();
            
            if (!name || !price || !category) {
                showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
                return;
            }
            
            const newMeal = {
                id: nextMealId++,
                name,
                price,
                category,
                description
            };
            
            meals.push(newMeal);
            saveData();
            displayMenu();
            closeAddModal();
            showNotification('تم إضافة الوجبة بنجاح ✅');
        });
    }
    
    // البحث
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', searchMeals);
    }
    
    // تحميل البيانات والعرض الأولي
    loadData();
    displayMenu();
    updateTotals();
});

// طباعة الطلب
function printOrder() {
    if (currentOrder.length === 0) {
        showNotification('لا توجد طلبات لطباعتها', 'warning');
        return;
    }
    
    window.print();
}

// مسح الطلب
function clearOrder() {
    if (currentOrder.length === 0) {
        showNotification('لا توجد طلبات لمسحها', 'warning');
        return;
    }
    
    showConfirm('هل أنت متأكد من رغبتك في مسح الطلب؟', () => {
        currentOrder = [];
        saveData();
        updateOrderDisplay();
        showNotification('تم مسح الطلب');
    });
}

// الإعدادات
function updateTaxRate() {
    const newRate = parseInt(document.getElementById('taxRate').value);
    if (!isNaN(newRate) && newRate >= 0 && newRate <= 100) {
        taxRate = newRate;
        saveData();
        updateTotals();
        showNotification('تم تحديث نسبة الضريبة');
    }
}

function exportData() {
    const data = {
        meals,
        currentOrder,
        timestamp: new Date().toLocaleString('ar-SA')
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cashier-data-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    showNotification('تم تصدير البيانات');
}

function clearAllData() {
    showConfirm('هل أنت متأكد من حذف جميع البيانات؟ هذا الإجراء لا يمكن التراجع عنه.', () => {
        localStorage.clear();
        meals = [];
        currentOrder = [];
        displayMenu();
        updateOrderDisplay();
        showNotification('تم حذف جميع البيانات');
    });
}

// رسائل الإشعارات
function showNotification(message, type = 'success') {
    // نموذج بسيط للإشعارات
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#10b981'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// نافذة التأكيد
let confirmCallback;

function showConfirm(message, callback) {
    confirmCallback = callback;
    document.getElementById('confirmMessage').textContent = message;
    document.getElementById('confirmModal').classList.add('active');
}

function closeConfirmModal() {
    document.getElementById('confirmModal').classList.remove('active');
}

function confirmAction() {
    if (confirmCallback) {
        confirmCallback();
    }
    closeConfirmModal();
}

// إغلاق النوافذ عند النقر خارجها
document.addEventListener('click', function(event) {
    const modal = event.target.closest('.modal');
    if (modal && event.target === modal) {
        modal.classList.remove('active');
    }
});