/**
 * TOKO KUE BILLY - INTERACTIVE SCRIPTS
 * Bakery Landing Page Functionality
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Product Catalog Data ---
  const products = {
    'brownies': {
      id: 'brownies',
      name: 'Brownies Coklat',
      price: 65000,
      priceFormatted: 'Rp 65.000',
      portion: 'Ukuran 20x10 cm (10-12 potong)',
      image: 'assets/images/brownies.jpg',
      category: 'brownies-bolu',
      desc: 'Fudgy brownies kaya dark chocolate dengan shiny crust renyah di luar dan lumer di dalam.'
    },
    'bolu-coklat': {
      id: 'bolu-coklat',
      name: 'Bolu Coklat',
      price: 75000,
      priceFormatted: 'Rp 75.000',
      portion: 'Loyang diameter 20 cm',
      image: 'assets/images/bolu-coklat.jpg',
      category: 'brownies-bolu',
      desc: 'Sponge cake chiffon coklat yang lembut mengembang alami dengan drizzle ganache coklat lezat.'
    },
    'donat': {
      id: 'donat',
      name: 'Donat Homemade',
      price: 45000,
      priceFormatted: 'Rp 45.000',
      portion: '1 Box isi 6 pcs (Mix Varian)',
      image: 'assets/images/donat.jpg',
      category: 'donat-cookies',
      desc: 'Donat kentang klasik empuk & montok dengan 3 pilihan topping: gula halus, meses coklat, dan keju gurih.'
    },
    'kue-tart': {
      id: 'kue-tart',
      name: 'Kue Tart',
      price: 180000,
      priceFormatted: 'Mulai Rp 180.000',
      portion: 'Diameter 16 cm (Tersedia custom ukuran)',
      image: 'assets/images/kue-tart.jpg',
      category: 'tart-tradisional',
      desc: 'Custom celebration cake bertekstur lembut dengan buttercream vanila ringan, buah segar & salted caramel.'
    },
    'cookies': {
      id: 'cookies',
      name: 'Cookies',
      price: 55000,
      priceFormatted: 'Rp 55.000',
      portion: '1 Jar toples kaca (isi 8 pcs besar)',
      image: 'assets/images/cookies.jpg',
      category: 'donat-cookies',
      desc: 'Soft-baked artisan cookies bertabur potongan coklat leleh dan taburan sea salt gurih renyah.'
    },
    'kue-tradisional': {
      id: 'kue-tradisional',
      name: 'Kue Tradisional',
      price: 120000,
      priceFormatted: 'Rp 120.000',
      portion: '1 Box Lapis Legit / Pandan Chiffon',
      image: 'assets/images/kue-tradisional.jpg',
      category: 'tart-tradisional',
      desc: 'Lapis legit bumbu spekkek wangi berlayer halus dengan mentega wisman, berpadu pandan chiffon harum.'
    }
  };

  // --- 2. WhatsApp Configuration ---
  const BAKERY_PHONE = '6281234567890'; // Bakery WhatsApp Number

  // --- 3. Sticky Header Effect ---
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 4. Mobile Menu Toggle ---
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = navLinks.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when clicking any nav link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- 5. Menu Filter Category Pills ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.dataset.filter;

      productCards.forEach(card => {
        const category = card.dataset.category;
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // --- 6. Interactive Order Modal ---
  const orderDialog = document.getElementById('orderDialog');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const orderForm = document.getElementById('orderForm');
  const orderPreviewImg = document.getElementById('orderPreviewImg');
  const orderProductName = document.getElementById('orderProductName');
  const orderProductPortion = document.getElementById('orderProductPortion');
  const orderTotalDisplay = document.getElementById('orderTotalDisplay');
  const qtyMinusBtn = document.getElementById('qtyMinusBtn');
  const qtyPlusBtn = document.getElementById('qtyPlusBtn');
  const qtyDisplay = document.getElementById('qtyDisplay');
  const deliveryDateInput = document.getElementById('deliveryDateInput');
  const orderNotesInput = document.getElementById('orderNotesInput');

  let currentProduct = null;
  let currentQuantity = 1;

  // Set min date for delivery to tomorrow or today
  if (deliveryDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    deliveryDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // Setup Light Dismiss fallback for Dialogs (from modern-web-guidance)
  const dialogElements = document.querySelectorAll('dialog');
  dialogElements.forEach(dialog => {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (!isDialogContent) {
          dialog.close();
        }
      });
    }
  });

  // Open Order Modal function
  window.openOrderModal = function(productId) {
    const prod = products[productId] || products['brownies'];
    currentProduct = prod;
    currentQuantity = 1;

    if (orderPreviewImg) orderPreviewImg.src = prod.image;
    if (orderProductName) orderProductName.textContent = prod.name;
    if (orderProductPortion) orderProductPortion.textContent = prod.portion;
    if (qtyDisplay) qtyDisplay.textContent = '1';
    if (orderNotesInput) orderNotesInput.value = '';

    updateOrderSummary();

    if (orderDialog) {
      orderDialog.showModal();
    }
  };

  function updateOrderSummary() {
    if (!currentProduct) return;
    const total = currentProduct.price * currentQuantity;
    const formatted = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(total);

    if (orderTotalDisplay) {
      orderTotalDisplay.textContent = formatted;
    }
  }

  if (qtyMinusBtn && qtyPlusBtn && qtyDisplay) {
    qtyMinusBtn.addEventListener('click', () => {
      if (currentQuantity > 1) {
        currentQuantity--;
        qtyDisplay.textContent = currentQuantity;
        updateOrderSummary();
      }
    });

    qtyPlusBtn.addEventListener('click', () => {
      if (currentQuantity < 50) {
        currentQuantity++;
        qtyDisplay.textContent = currentQuantity;
        updateOrderSummary();
      }
    });
  }

  if (modalCloseBtn && orderDialog) {
    modalCloseBtn.addEventListener('click', () => {
      orderDialog.close();
    });
  }

  // Handle Form Submission -> Send to WhatsApp
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!currentProduct) return;

      const customerName = document.getElementById('customerName')?.value || 'Pelanggan';
      const deliveryDate = deliveryDateInput?.value || 'Segera';
      const notes = orderNotesInput?.value.trim() || 'Tidak ada catatan khusus';
      const totalAmount = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
      }).format(currentProduct.price * currentQuantity);

      const messageText = `Halo Toko Kue Billy! 👋
Saya ingin memesan kue homemade:

🍰 *Pesanan:* ${currentProduct.name}
📦 *Jumlah:* ${currentQuantity}
💵 *Estimasi Total:* ${totalAmount}
📅 *Rencana Pengiriman/Ambil:* ${deliveryDate}
👤 *Nama Pemesan:* ${customerName}
📝 *Catatan/Ucapan:* ${notes}

Apakah pesanan ini dapat diproses untuk tanggal tersebut? Terima kasih! ✨`;

      const encodedMessage = encodeURIComponent(messageText);
      const waUrl = `https://wa.me/${BAKERY_PHONE}?text=${encodedMessage}`;

      // Open WhatsApp in new tab
      window.open(waUrl, '_blank');
      orderDialog.close();
    });
  }

  // --- 7. Gallery Lightbox Modal ---
  const lightboxDialog = document.getElementById('lightboxDialog');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.gallery-img');
      const title = item.querySelector('.gallery-caption-title')?.textContent || 'Toko Kue Billy';
      
      if (lightboxImg && img) lightboxImg.src = img.src;
      if (lightboxCaption) lightboxCaption.textContent = title;

      if (lightboxDialog) {
        lightboxDialog.showModal();
      }
    });
  });

  if (lightboxCloseBtn && lightboxDialog) {
    lightboxCloseBtn.addEventListener('click', () => {
      lightboxDialog.close();
    });
  }

  // --- 8. Nav Link Highlight on Scroll ---
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');
      const navItem = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        if (navItem) navItem.classList.add('active');
      }
    });
  });
});
