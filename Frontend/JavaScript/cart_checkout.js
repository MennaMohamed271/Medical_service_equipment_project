
// 1. تحميل السلة من الذاكرة (LocalStorage)
let cart = JSON.parse(localStorage.getItem("medical_cart")) || [];

// 2. دالة حفظ حالة السلة في الذاكرة
function saveToLocalStorage() {
  localStorage.setItem("medical_cart", JSON.stringify(cart));
}

// 3. دالة إضافة منتج جديد (تُستدعى من صفحة المنتجات مثلاً)
function addItemToCart(id, name, price) {
  const found = cart.find((item) => item.id === id);
  if (found) {
    found.qty++;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }
  saveToLocalStorage();
  renderCart();
}

// 4. دالة عرض محتويات السلة
function renderCart() {
  const list = document.getElementById("cart-items-list");
  const totalDisplay = document.getElementById("grand-total");

  // تأكد إن العناصر موجودة في الصفحة الحالية
  if (!list || !totalDisplay) return;

  list.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    list.innerHTML =
      '<p style="text-align:center; color:#888; padding: 20px;">The cart is empty</p>';
    totalDisplay.innerText = "$0.00";
    return;
  }

  cart.forEach((item) => {
    total += item.price * item.qty;
    const row = document.createElement("div");
    row.className = "cart-item";

    row.innerHTML = `
            <div class="item-info">
                <h4>${item.name}</h4>
            </div>
            <div class="qty-control">
                <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                <span class="qty-number">${item.qty}</span>
                <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
            </div>
            <div class="item-price">$${(item.price * item.qty).toFixed(2)}</div>
            <button class="remove-btn" onclick="remove(${item.id})">Remove</button>
        `;
    list.appendChild(row);
  });

  totalDisplay.innerText = `$${total.toFixed(2)}`;
}

// 5. تحديث الكمية (زيادة أو نقصان)
function updateQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty < 1) {
      remove(id);
    } else {
      saveToLocalStorage();
      renderCart();
    }
  }
}

// 6. حذف منتج نهائياً من السلة
function remove(id) {
  cart = cart.filter((i) => i.id !== id);
  saveToLocalStorage();
  renderCart();
}

// 7. عند تحميل الصفحة (تفعيل الأزرار وعرض البيانات)
document.addEventListener("DOMContentLoaded", () => {
  // عرض السلة المخزنة فوراً
  renderCart();

  // تفعيل زر "Pay Now" في صفحة الدفع
  const payNowBtn = document.getElementById("pay-now-btn");
  if (payNowBtn) {
    payNowBtn.onclick = (e) => {
      e.preventDefault();
      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }
      alert("✅ Payment Successful! Thank you for your order.");

      // تصفير السلة بعد الدفع بنجاح
      cart = [];
      saveToLocalStorage();
      window.location.href = "cart.html";
    };
  }
});
function addItemToCart(id, name, price) {
  const found = cart.find((item) => item.id === id);
  if (found) {
    found.qty++;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }
  saveToLocalStorage();
  renderCart();
  alert(name + " added to cart ✅"); // رسالة لكل إضافة
}
