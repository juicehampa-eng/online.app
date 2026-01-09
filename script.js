const products = [
    { id: 1, name: 'عصير برتقال', category: 'fresh' },
    { id: 2, name: 'عصير مانجو', category: 'fresh' },
    { id: 3, name: 'كوكتيل هامبا خاص', category: 'cocktails' },
    { id: 4, name: 'طبق فواكه مشكل', category: 'dishes' },
    { id: 5, name: 'آيس كريم فانيليا', category: 'icecream' },
    { id: 6, name: 'موهيتو فراولة', category: 'mojito' },
    // أضف المزيد من الأصناف هنا
];

let cart = [];

function showCategory(category) {
    // تحديث الأزرار
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    const filtered = products.filter(p => p.category === category);

    filtered.forEach(p => {
        grid.innerHTML += `
            <div class="product-card">
                <h3>${p.name}</h3>
                <select id="size-${p.id}">
                    <option value="صغير">صغير</option>
                    <option value="وسط">وسط</option>
                    <option value="كبير">كبير</option>
                    <option value="كانز">كانز</option>
                    <option value="لتر">لتر</option>
                    <option value="لتر ونص">لتر ونص</option>
                </select>
                <button class="add-btn" onclick="addToCart(${p.id}, '${p.name}')">إضافة للطلب</button>
            </div>
        `;
    });
}

function addToCart(id, name) {
    const size = document.getElementById(`size-${id}`).value;
    const itemIndex = cart.findIndex(item => item.id === id && item.size === size);

    if (itemIndex > -1) {
        cart[itemIndex].qty++;
    } else {
        cart.push({ id, name, size, qty: 1 });
    }
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.reduce((acc, item) => acc + item.qty, 0);
}

function toggleCartModal() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
    renderCartItems();
}

function renderCartItems() {
    const list = document.getElementById('cart-items-list');
    list.innerHTML = cart.length === 0 ? '<p>السلة فارغة</p>' : '';

    cart.forEach((item, index) => {
        list.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong> <br>
                    <small>الحجم: ${item.size}</small>
                </div>
                <div class="qty-controls">
                    <button onclick="changeQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                    <button onclick="removeItem(${index})" style="color:red; margin-right:10px;">🗑️</button>
                </div>
            </div>
        `;
    });
}

function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty < 1) cart.splice(index, 1);
    updateCartUI();
    renderCartItems();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
    renderCartItems();
}

function sendOrder(method) {
    const name = document.getElementById('cust-name').value;
    const phone = document.getElementById('cust-phone').value;
    const address = document.getElementById('cust-address').value;
    const notes = document.getElementById('cust-notes').value;

    if (!name || !phone || !address || cart.length === 0) {
        alert('الرجاء تعبئة جميع البيانات وإضافة منتجات للسلة');
        return;
    }

    let orderText = `*طلب جديد - هامبا جوس*\n\n`;
    orderText += `*الاسم:* ${name}\n`;
    orderText += `*الجوال:* ${phone}\n`;
    orderText += `*العنوان:* ${address}\n`;
    orderText += `*الملاحظات:* ${notes || 'لا يوجد'}\n\n`;
    orderText += `*الطلبات:*\n`;

    cart.forEach(item => {
        orderText += `- ${item.name} (${item.size}) x ${item.qty}\n`;
    });

    if (method === 'whatsapp') {
        const waNumber = "96777501205"; // تعديل الرقم هنا مع رمز الدولة
        window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(orderText)}`);
    } else {
        const email = "juicehampa@gmail.com";
        const subject = `طلب جديد من ${name}`;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(orderText)}`;
    }
}

// تشغيل التصنيف الأول عند الفتح
showCategory('fresh');