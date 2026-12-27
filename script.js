document.addEventListener('DOMContentLoaded', function () {

  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-filter');

      productCards.forEach(function (card) {
        const cardCategory = card.getAttribute('data-category');
        if (selectedCategory === 'all' || selectedCategory === cardCategory) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  const favIcons = document.querySelectorAll('.fav-icon');
  favIcons.forEach(function (icon) {
    icon.addEventListener('click', function (e) {
      e.stopPropagation();
      icon.classList.toggle('active');
    });
  });

  let cart = [];
  const cartCountEl = document.getElementById('cart-count');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartTotalEl = document.getElementById('cart-total');
  const cartOverlay = document.getElementById('cart-overlay');
  const openCartBtn = document.getElementById('open-cart-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const checkoutBtn = document.getElementById('checkout-btn');

  const mySocialPageUrl = 'https://instagram.com';

  if (openCartBtn && cartOverlay) {
    openCartBtn.addEventListener('click', () => cartOverlay.classList.add('open'));
  }
  if (closeCartBtn && cartOverlay) {
    closeCartBtn.addEventListener('click', () => cartOverlay.classList.remove('open'));
  }

  function extractPrice(priceEl) {
    if (!priceEl) return 0;
    const rawAttr = priceEl.getAttribute('data-price');
    if (rawAttr !== null && rawAttr.trim() !== '') {
      return Number(rawAttr) || 0;
    }
    const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
    const normalized = priceEl.textContent.replace(/[٠-٩]/g, d => arabicDigits.indexOf(d));
    const match = normalized.match(/\d+(\.\d+)?/);
    return match ? Number(match[0]) : 0;
  }

  const addButtons = document.querySelectorAll('.order-btn');
  addButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const card = button.closest('.product-card');
      const name = card.querySelector('h3').textContent.trim();
      const price = extractPrice(card.querySelector('.price'));

      cart.push({ name: name, price: price });
      updateCartUI();

      const originalText = button.textContent;
      button.textContent = 'تمت الإضافة ✓';
      button.style.backgroundColor = '#2a9d8f';
      setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '#e63946';
      }, 800);
    });
  });

  function updateCartUI() {
    if (cartCountEl) cartCountEl.textContent = cart.length;
    if (!cartItemsList || !cartTotalEl) return;

    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<li class="empty-msg">السلة فارغة حالياً.. اختاري قطعة تعجبك!</li>';
      cartTotalEl.textContent = '0 ج.م';
      return;
    }

    let total = 0;
    cart.forEach(function (item, index) {
      total += item.price;

      const li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML = `
        <span>${item.name} (${item.price} ج.م)</span>
        <button class="remove-item-btn" data-index="${index}">حذف</button>
      `;
      cartItemsList.appendChild(li);
    });

    cartTotalEl.textContent = total + ' ج.م';

    document.querySelectorAll('.remove-item-btn').forEach(function (delBtn) {
      delBtn.addEventListener('click', function () {
        const itemIndex = Number(delBtn.getAttribute('data-index'));
        cart.splice(itemIndex, 1);
        updateCartUI();
      });
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function () {
      if (cart.length === 0) {
        alert('السلة فارغة! أضيفي منتج واحد على الأقل أولاً.');
        return;
      }

      let orderSummary = 'أهلاً متجر Stitch & Style، حابب أطلب المنتجات دي:\n';
      let total = 0;

      cart.forEach(function (item, i) {
        orderSummary += `${i + 1}- ${item.name} (${item.price} ج.م)\n`;
        total += item.price;
      });

      orderSummary += `\nالإجمالي: ${total} ج.م`;

      navigator.clipboard.writeText(orderSummary).then(function () {
        alert('تم نسخ فاتورة طلبك بالكامل! ❤️\nسيتم تحويلك الآن لصفحتنا، اعمل لصق (Paste) في الرسائل لإرسال الطلب.');
        window.open(https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.instagram.com%2Fsamarsamir2026%3Ffbclid%3DIwZXh0bgNhZW0CMTAAcGRvZgVicmlkETFHalY1ZVlTS1IyYXQ0YUxac3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHzSk7BGVeX6zDcQAsEZKCcLI6M6VizWIY8vHVID2CHiwyef1XEGUU1Ep5aVu_aem_N2K-zOetNjZJmaxMNw8xVw&h=AUC4_01ndFcnESNDFganYSR4IzDLd3_7qLaOdUV84KC8Jat-YSTAcDdyZDYFOo6L9SVTzTSUHGKAbnV5AbEIFfYA8jcasbWOHeNJkLxLdofz4qySMjp7Cou3qlbZbaRF8W7E, '_blank');
      }).catch(function () {
        window.open(https://l.facebook.com/l.php?u=https%3A%2F%2Fwww.instagram.com%2Fsamarsamir2026%3Ffbclid%3DIwZXh0bgNhZW0CMTAAcGRvZgVicmlkETFHalY1ZVlTS1IyYXQ0YUxac3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHzSk7BGVeX6zDcQAsEZKCcLI6M6VizWIY8vHVID2CHiwyef1XEGUU1Ep5aVu_aem_N2K-zOetNjZJmaxMNw8xVw&h=AUC4_01ndFcnESNDFganYSR4IzDLd3_7qLaOdUV84KC8Jat-YSTAcDdyZDYFOo6L9SVTzTSUHGKAbnV5AbEIFfYA8jcasbWOHeNJkLxLdofz4qySMjp7Cou3qlbZbaRF8W7E, '_blank');
      });
    });
  }

});
