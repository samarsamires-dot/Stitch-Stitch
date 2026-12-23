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
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  const favIcons = document.querySelectorAll('.fav-icon');
  favIcons.forEach(function (icon) {
    icon.addEventListener('click', function () {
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

  openCartBtn.addEventListener('click', () => cartOverlay.classList.add('open'));
  closeCartBtn.addEventListener('click', () => cartOverlay.classList.remove('open'));

  const addButtons = document.querySelectorAll('.order-btn');
  addButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const card = button.closest('.product-card');
      const name = card.querySelector('h3').textContent;
      const price = Number(card.querySelector('.price').getAttribute('data-price'));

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
    cartCountEl.textContent = cart.length;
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
      window.openhttps://www.instagram.com/samarsamir2026?fbclid=IwY2xjawWY7yRleHRuA2FlbQIxMABwZG9mBWJyaWQRMWVIWjMzcE9CWExma0ZjbjNzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfF5IhB8uV_8BCzlWUCcu8k4Yo9KaN-Re8rBM3yOdxsbRcl-DJyI84ujGeTB8_aem_AKaazcao7iO7tRksE4I3Kg, '_blank');
    }).catch(function () {
      window.open(https://www.instagram.com/samarsamir2026?fbclid=IwY2xjawWY7yRleHRuA2FlbQIxMABwZG9mBWJyaWQRMWVIWjMzcE9CWExma0ZjbjNzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfF5IhB8uV_8BCzlWUCcu8k4Yo9KaN-Re8rBM3yOdxsbRcl-DJyI84ujGeTB8_aem_AKaazcao7iO7tRksE4I3Kg, '_blank');
    });
  });

});
