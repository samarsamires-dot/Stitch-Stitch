document.addEventListener('DOMContentLoaded', function () {
  
  // 1. تفعيل أيقونات القلب (المفضلة)
  const favIcons = document.querySelectorAll('.fav-icon');

  favIcons.forEach(function (icon) {
    icon.addEventListener('click', function () {
      icon.classList.toggle('active');
    });
  });

  // 2. تفعيل أزرار "اطلب الآن" وتحويلها لإنستجرام أو فيسبوك
  const orderButtons = document.querySelectorAll('.order-btn');
  
  // ضعي رابط صفحة الإنستجرام أو الفيسبوك الخاصة بمتجرك هنا:
  const mySocialPageUrl = 'https://instagram.com'; 

  orderButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const card = button.closest('.product-card');
      const productName = card.querySelector('h3').textContent;
      const productPrice = card.querySelector('.price').textContent;

      // تجهيز نص الطلب
      const orderText = `أهلاً متجر Stitch & Style، حابب أطلب المنتج ده:\n- المنتج: ${productName}\n- السعر: ${productPrice}`;

      // نسخ تفاصيل الطلب تلقائياً لحافظة جهاز العميل (Clipboard)
      navigator.clipboard.writeText(orderText).then(function () {
        alert('تم نسخ تفاصيل المنتج! ❤️\nسيتم تحويلك الآن لصفحتنا، فقط اعمل لصق (Paste) في الرسائل لإرسال طلبك.');
        window.open(mySocialPageUrl, '_blank');
      }).catch(function () {
        // في حالة عدم دعم المتصفح للنسخ التلقائي، يفتح الصفحة مباشرة
        window.open(mySocialPageUrl, '_blank');
      });
    });
  });

});
