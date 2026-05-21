// بيانات الوجبات
let meals = [
    { id: 1, name: 'برجر فاخر', price: 25, category: 'برجر' },
    { id: 2, name: 'برجر عادي', price: 15, category: 'برجر' },
    { id: 3, name: 'ساندويتش دجاج', price: 18, category: 'ساندويتش' },
    { id: 4, name: 'بيتزا كبيرة', price: 35, category: 'بيتزا' },
    { id: 5, name: 'أرز بالدجاج', price: 20, category: 'أرز' },
    { id: 6, name: 'عصير برتقال', price: 8, category: 'مشروبات' },
    { id: 7, name: 'حلويات متنوعة', price: 12, category: 'حلويات' }
];

// بيانات الطلب الحالي
let currentOrder = [];
let nextMealId = 8;

// تحميل البيانات من التخزين المحلي
function loadData() {
    const savedMeals = localStorage.getItem('meals');
    const savedOrder = localStorage.getItem('currentOrder');
    
    if (savedMeals) {
        meals = JSON.parse(savedMeals);
    }
    
    if (savedOrder) {
        currentOrder = JSON.parse(savedOrder);
    }
    
    const savedId = localStorage.getItem('nextMealId');
    if (savedId) {
        nextMealId = parseInt(savedId);
    }
}

// حفظ البيانات في التخزين المحلي
function saveData() {
    localStorage.setItem('meals', JSON.stringify(meals));
    localStorage.setItem('currentOrder', JSON.stringify(currentOrder));
    localStorage.setItem('nextMealId', nextMealId);
}

// عرض قائمة الوجبات
function displayMenu() {
    const menuList = document.getElementById('menuList');
    menuList.innerHTML = '';
    
    meals.forEach(meal => {
        const mealElement = document.createElement('div');
        mealElement.className = 'meal-item';
        mealElement.innerHTML = `
            <div class="meal-info">
                <div class="meal-name">${meal.name}</div>
                <div class="meal-category">${meal.category}</div>
            </div>
            <div class="meal-price">${meal.price} ريال</div>
            <button class="add-btn" onclick="addToOrder(${meal.id})">➕</button>
        `;
        menuList.appendChild(mealElement);
    });
}

// إضافة وجبة إلى الطلب
function addToOrder(mealId) {
    const meal = meals.find(m => m.id === mealId);
    
    if (!meal) return;
    
    // البحث عن الوجبة في الطلب الحالي
    const existingOrder = currentOrder.find(item => item.id === mealId);
    
    if (existingOrder) {
        existingOrder.quantity++;
    } else {
        currentOrder.push({
            id: meal.id,
            name: meal.name,
            price: meal.price,
            quantity: 1
        });
    }
    
    saveData();
    displayOrder();
    updateTotal();
}

// عرض الطلب الحالي
function displayOrder() {
    const orderItems = document.getElementById('orderItems');
    
    if (currentOrder.length === 0) {
        orderItems.innerHTML = '<p class="empty-message">لا توجد طلبات حالياً</p>';
        return;
    }
    
    orderItems.innerHTML = '';
    
    currentOrder.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'order-item';
        const totalPrice = item.price * item.quantity;
        itemElement.innerHTML = `
            <div class="order-item-details">
                <div class="order-item-name">${item.name}</div>
                <div class="order-item-quantity">الكمية: 
                    <input type="number" value="${item.quantity}" min="1" 
                           onchange="updateQuantity(${item.id}, this.value)" 
                           style="width: 50px; padding: 5px; border: 1px solid #ddd; border-radius: 5px;">
                </div>
            </div>
            <div class="order-item-price">${totalPrice} ريال</div>
            <button class="remove-btn" onclick="removeFromOrder(${item.id})">✕</button>
        `;
        orderItems.appendChild(itemElement);
    });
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
        displayOrder();
        updateTotal();
    }
}

// إزالة وجبة من الطلب
function removeFromOrder(mealId) {
    currentOrder = currentOrder.filter(item => item.id !== mealId);
    saveData();
    displayOrder();
    updateTotal();
}

// تحديث الإجمالي
function updateTotal() {
    const subtotal = currentOrder.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.15;
    const total = subtotal + tax;
    
    document.getElementById('totalAmount').textContent = subtotal.toFixed(2) + ' ريال';
    document.getElementById('taxAmount').textContent = tax.toFixed(2) + ' ريال';
    document.getElementById('finalTotal').textContent = total.toFixed(2) + ' ريال';
}

// مسح الطلب
function clearOrder() {
    if (currentOrder.length === 0) {
        alert('لا توجد طلبات لمسحها');
        return;
    }
    
    if (confirm('هل أنت متأكد من رغبتك في مسح الطلب؟')) {
        currentOrder = [];
        saveData();
        displayOrder();
        updateTotal();
    }
}

// طباعة الطلب
function printOrder() {
    if (currentOrder.length === 0) {
        alert('لا توجد طلبات لطباعتها');
        return;
    }
    
    window.print();
}

// فتح نافذة إضافة وجبة
function openAddModal() {
    document.getElementById('addModal').classList.add('active');
}

// إغلاق نافذة إضافة وجبة
function closeAddModal() {
    document.getElementById('addModal').classList.remove('active');
    document.getElementById('addMealForm').reset();
}

// إضافة وجبة جديدة
document.getElementById('addMealForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('mealName').value.trim();
    const price = parseFloat(document.getElementById('mealPrice').value);
    const category = document.getElementById('mealCategory').value;
    
    if (!name || !price || !category) {
        alert('يرجى ملء جميع الحقول');
        return;
    }
    
    const newMeal = {
        id: nextMealId++,
        name: name,
        price: price,
        category: category
    };
    
    meals.push(newMeal);
    saveData();
    displayMenu();
    closeAddModal();
    
    alert('تمت إضافة الوجبة بنجاح! ✅');
});

// إغلاق النافذة عند النقر خارجها
window.addEventListener('click', function(event) {
    const modal = document.getElementById('addModal');
    if (event.target === modal) {
        closeAddModal();
    }
});

// تحميل البيانات والعرض الأولي
window.addEventListener('load', function() {
    loadData();
    displayMenu();
    displayOrder();
    updateTotal();
});