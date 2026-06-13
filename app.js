/**
 * Zarar Perfumes — Dark Luxury E-Commerce SPA
 * Core Application Logic & Interactions
 */

// --- 1. PRODUCT CATALOG DATA ---
const PRODUCTS = [
  {
    id: 'bleu-de-zarar',
    name: 'Bleu de Zarar',
    tagline: 'The Essence of Untamed Sophistication',
    price: 185,
    volume: '100ml',
    image: 'images/CHANELBLUEDECHANELLEPARFUMHOMME100ML_FRONT.jpg',
    category: 'Homme',
    notes: {
      top: 'Grapefruit, Lemon, Mint, Pink Pepper',
      heart: 'Ginger, Nutmeg, Jasmine, Iso E Super',
      base: 'Incense, Vetiver, Cedar, Sandalwood, Patchouli, Labdanum'
    },
    description: 'An aromatic-woody fragrance representing absolute independence, capturing the spirit of a man who chooses his own destiny. Built around a refined combination of citrus and incense that hovers weightlessly on the skin.'
  },
  {
    id: 'khamr-oud',
    name: 'Khamr Oud',
    tagline: 'Warm Spicy & Ethereal Amber',
    price: 210,
    volume: '100ml',
    image: 'images/KHAMR_Thumbnail_-1.jpg',
    category: 'Unisex',
    notes: {
      top: 'Cognac, Cinnamon, Oakwood',
      heart: 'Tonka Bean, Dates, Praline, Tuberose',
      base: 'Vanilla, Sweet Benzoin, Sandalwood, Agarwood (Oud)'
    },
    description: 'A luxurious, sweet, and warm gourmand elixir that wraps you in rich notes of fine cognac, rare woods, and amber sweetness. Rich yet weightless, offering an unparalleled trail of warmth.'
  },
  {
    id: 'aura-royale',
    name: 'Aura Royale',
    tagline: 'Delicate Floral, Amber & Silk',
    price: 195,
    volume: '100ml',
    image: 'images/aura1.jpg',
    category: 'Femme',
    notes: {
      top: 'Bergamot, Lychee, Pear',
      heart: 'Turkish Rose, Oud, Incense',
      base: 'Woody Notes, Amber, Sweet Vanilla'
    },
    description: 'A sensual floral-amber masterpiece. It opens with refreshing fruits, unfolding into a majestic heart of Turkish Rose and smoky incense, settled on a bed of amber and cashmere.'
  },
  {
    id: 'tonka-imperiale',
    name: 'Tonka Impériale',
    tagline: 'Intense Leather & Sweet Tobacco',
    price: 220,
    volume: '100ml',
    image: 'images/montale-arabians-tonka-cima.jpg',
    category: 'Unisex',
    notes: {
      top: 'Saffron, Bergamot',
      heart: 'Agarwood (Oud), Bulgarian Rose',
      base: 'Sugar Cane, White Musk, Amber, Oakmoss, Leather'
    },
    description: 'A bold, sophisticated fragrance inspired by majestic horses. It merges warm saffron and bergamot with a deep, sweet heart of sugar cane and premium Cambodian oud.'
  },
  {
    id: 'romance-eternelle',
    name: 'Romance Éternelle',
    tagline: 'Fresh Rose & White Musk Symphony',
    price: 175,
    volume: '100ml',
    image: 'images/romancce.jpg',
    category: 'Femme',
    notes: {
      top: 'Mandarin Orange, Blackcurrant, Peach',
      heart: 'Jasmine, Grasse Rose, Ylang-Ylang',
      base: 'Sandalwood, Patchouli, Musk, Vanilla'
    },
    description: 'A vibrant tribute to pure love and joy. A sparkling combination of fresh rose, juicy peach, and luxurious white musk that floats like a soft veil on the skin.'
  },
  {
    id: 'zarar-duet',
    name: 'The Zarar Duet',
    tagline: 'Exclusive Two-Fragrance Gift Set',
    price: 340,
    volume: '2 x 50ml',
    image: 'images/combo.jpg',
    category: 'Gift Set',
    notes: {
      top: 'A curated selection of our finest notes',
      heart: 'Double concentration of oil extracts',
      base: 'Presented in a handcrafted wood and gold box'
    },
    description: 'An elite collection pairing two of Zarar Perfumes\' most celebrated scents in elegant 50ml sizes. Presented in a handcrafted wood and gold box designed for true connoisseurs of weightless sensory art.'
  }
];

// --- 2. STATE ---
let cart = JSON.parse(localStorage.getItem('zarar_cart')) || [];
let selectedSize = '100ml';

// --- 3. DOM ELEMENTS ---
const homeView = document.getElementById('home-view');
const detailView = document.getElementById('detail-view');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountBadge = document.getElementById('cart-count');
const cartSubtotal = document.getElementById('cart-subtotal');
const toast = document.getElementById('toast');

// --- 4. INITIALIZATION & ROUTING ---
window.addEventListener('DOMContentLoaded', () => {
  setupProductCardListeners();
  updateCartBadge();
  handleHashRoute();

  window.addEventListener('hashchange', handleHashRoute);

  setupFormHandlers();
  runInitialHeroAnimations();
  setupScrollReveals();

  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

// Map click events to product cards
function setupProductCardListeners() {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('a')) return;

      const productId = card.getAttribute('data-id');
      if (productId) {
        window.location.hash = `#/product/${productId}`;
      }
    });
  });
}

// Hash routing controller
function handleHashRoute() {
  const hash = window.location.hash || '#/';

  if (hash === '#/' || hash === '') {
    showView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (hash.startsWith('#/product/')) {
    const productId = hash.replace('#/product/', '');
    const product = PRODUCTS.find(p => p.id === productId);
    if (product) {
      loadProductDetails(product);
      showView('detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = '#/';
    }
  } else if (hash === '#/products') {
    showView('home');
    setTimeout(() => {
      const el = document.getElementById('products');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  } else if (hash === '#/contact') {
    showView('home');
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }
}

function showView(viewName) {
  if (viewName === 'home') {
    detailView.classList.remove('active');
    detailView.style.display = 'none';
    homeView.style.display = 'block';
    homeView.classList.add('active');

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(homeView, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' });
    }
  } else if (viewName === 'detail') {
    homeView.classList.remove('active');
    homeView.style.display = 'none';
    detailView.style.display = 'block';
    detailView.classList.add('active');

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(detailView, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' });
      gsap.fromTo('#detail-image-container', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.1, ease: 'power3.out' });
      gsap.fromTo('#detail-info-container > *', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, delay: 0.2, ease: 'power2.out' });
    }
  }
}

// --- 5. PRODUCT DETAIL VIEW ---
function loadProductDetails(product) {
  const detailImageContainer = document.getElementById('detail-image-container');
  const detailInfoContainer = document.getElementById('detail-info-container');

  if (!detailImageContainer || !detailInfoContainer) return;

  detailImageContainer.innerHTML = `
    <div class="detail-image-wrap">
      <img 
        src="${product.image}" 
        alt="${product.name}"
      >
    </div>
  `;

  detailInfoContainer.innerHTML = `
    <div>
      <a href="#/" class="detail-back-link">
        <i data-lucide="arrow-left" style="width:14px;height:14px;"></i> Back to Collection
      </a>

      <div class="detail-category-line">
        <span class="cat-label">${product.category}</span>
        <span class="cat-dot"></span>
        <span class="cat-type">Premium Extrait</span>
      </div>

      <h1 class="detail-name">${product.name}</h1>
      <p class="detail-tagline">"${product.tagline}"</p>

      <div class="detail-price">$${product.price}</div>

      <p class="detail-description">${product.description}</p>

      <!-- Fragrance Pyramid -->
      <div class="frag-pyramid">
        <h4>Fragrance Pyramid</h4>
        <div class="frag-grid">
          <div class="frag-note">
            <span class="note-label">Top Notes</span>
            <span class="note-value">${product.notes.top}</span>
          </div>
          <div class="frag-note">
            <span class="note-label">Heart Notes</span>
            <span class="note-value">${product.notes.heart}</span>
          </div>
          <div class="frag-note">
            <span class="note-label">Base Notes</span>
            <span class="note-value">${product.notes.base}</span>
          </div>
        </div>
      </div>

      <!-- Size Selection -->
      <div class="size-selector">
        <span class="size-label">Select Volume</span>
        <div class="size-options">
          <button class="size-btn ${selectedSize === '100ml' ? 'active' : ''}" data-size="100ml">100 ml</button>
          <button class="size-btn ${selectedSize === '50ml' ? 'active' : ''}" data-size="50ml">50 ml (Classic)</button>
        </div>
      </div>

      <!-- Purchase Actions -->
      <div class="purchase-actions">
        <div class="qty-counter">
          <button id="qty-decrement"><i data-lucide="minus" style="width:14px;height:14px;"></i></button>
          <span id="detail-qty" class="qty-value">1</span>
          <button id="qty-increment"><i data-lucide="plus" style="width:14px;height:14px;"></i></button>
        </div>
        <button id="add-to-cart-detail" class="add-to-bag-btn">
          Add to Bag <i data-lucide="shopping-bag" style="width:14px;height:14px;"></i>
        </button>
      </div>
    </div>
  `;

  // Initialize icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Size button bindings
  const sizeBtns = detailInfoContainer.querySelectorAll('.size-btn');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      selectedSize = e.currentTarget.getAttribute('data-size');
      sizeBtns.forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
    });
  });

  // Quantity controls
  let currentQty = 1;
  const qtyDisplay = document.getElementById('detail-qty');
  const decBtn = document.getElementById('qty-decrement');
  const incBtn = document.getElementById('qty-increment');
  const addToCartBtn = document.getElementById('add-to-cart-detail');

  decBtn.addEventListener('click', () => {
    if (currentQty > 1) {
      currentQty--;
      qtyDisplay.textContent = currentQty;
    }
  });

  incBtn.addEventListener('click', () => {
    currentQty++;
    qtyDisplay.textContent = currentQty;
  });

  addToCartBtn.addEventListener('click', () => {
    addToCart(product.id, currentQty, selectedSize);
    currentQty = 1;
    qtyDisplay.textContent = currentQty;
  });
}

// --- 6. CART ACTIONS ---
function addToCart(productId, quantity = 1, size = '100ml') {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingItemIndex = cart.findIndex(item => item.product.id === productId && item.size === size);

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({ product, quantity, size });
  }

  saveCart();
  renderCart();
  updateCartBadge();
  toggleCartDrawer(true);
  showToast(`Added ${quantity}x ${product.name} (${size}) to your bag.`);
}

function updateCartQuantity(index, delta) {
  if (index < 0 || index >= cart.length) return;

  cart[index].quantity += delta;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
  updateCartBadge();
}

function removeFromCart(index) {
  if (index < 0 || index >= cart.length) return;
  const itemName = cart[index].product.name;

  cart.splice(index, 1);

  saveCart();
  renderCart();
  updateCartBadge();
  showToast(`Removed ${itemName} from your bag.`);
}

function saveCart() {
  localStorage.setItem('zarar_cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  if (cartCountBadge) {
    cartCountBadge.textContent = totalItems;
    if (totalItems > 0) {
      cartCountBadge.classList.add('visible');
    } else {
      cartCountBadge.classList.remove('visible');
    }
  }
}

function renderCart() {
  if (!cartItemsContainer) return;
  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <i data-lucide="shopping-bag" style="width:36px;height:36px;color:var(--text-muted);stroke-width:1;"></i>
        <p>Your bag is empty</p>
        <p class="cart-empty-sub">Discover our exclusive fragrances and select your signature bottle.</p>
        <button id="cart-shop-now">Shop Collection</button>
      </div>
    `;

    const shopNowBtn = document.getElementById('cart-shop-now');
    if (shopNowBtn) {
      shopNowBtn.addEventListener('click', () => {
        toggleCartDrawer(false);
        window.location.hash = '#/products';
      });
    }

    cartSubtotal.textContent = '$0.00';

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
    return;
  }

  let subtotal = 0;

  cart.forEach((item, index) => {
    subtotal += item.product.price * item.quantity;

    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div class="cart-item-img">
        <img src="${item.product.image}" alt="${item.product.name}">
      </div>
      <div class="cart-item-info">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <h4>${item.product.name}</h4>
            <span class="cart-item-size">${item.size}</span>
          </div>
          <button class="remove-item-btn remove-cart-item" data-index="${index}">
            <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
          </button>
        </div>
        <div class="cart-item-controls">
          <div class="qty-controls">
            <button class="qty-btn qty-dec-btn" data-index="${index}">
              <i data-lucide="minus" style="width:10px;height:10px;"></i>
            </button>
            <span class="qty-display">${item.quantity}</span>
            <button class="qty-btn qty-inc-btn" data-index="${index}">
              <i data-lucide="plus" style="width:10px;height:10px;"></i>
            </button>
          </div>
          <span class="cart-item-price">$${(item.product.price * item.quantity).toFixed(2)}</span>
        </div>
      </div>
    `;
    cartItemsContainer.appendChild(cartItem);
  });

  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;

  // Bind controls
  cartItemsContainer.querySelectorAll('.qty-dec-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.currentTarget.getAttribute('data-index'));
      updateCartQuantity(idx, -1);
    });
  });

  cartItemsContainer.querySelectorAll('.qty-inc-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.currentTarget.getAttribute('data-index'));
      updateCartQuantity(idx, 1);
    });
  });

  cartItemsContainer.querySelectorAll('.remove-cart-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.currentTarget.getAttribute('data-index'));
      removeFromCart(idx);
    });
  });

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function toggleCartDrawer(isOpen) {
  if (isOpen) {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
    renderCart();
  } else {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
  }
}

// Bind Cart Open/Close
document.getElementById('cart-toggle-btn').addEventListener('click', () => toggleCartDrawer(true));
document.getElementById('close-cart-btn').addEventListener('click', () => toggleCartDrawer(false));
cartOverlay.addEventListener('click', () => toggleCartDrawer(false));

// --- 7. ANIMATIONS & SCROLL REVEALS ---
function runInitialHeroAnimations() {
  if (typeof gsap === 'undefined') return;

  gsap.timeline()
    .fromTo('#hero-eyebrow', { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, delay: 0.2, ease: 'power4.out' })
    .fromTo('#hero-title', { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: 'power4.out' }, '-=0.8')
    .fromTo('#hero-desc', { y: 15, opacity: 0 }, { y: 0, opacity: 0.7, duration: 0.9, ease: 'power2.out' }, '-=0.8')
    .fromTo('#hero-cta', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }, '-=0.6')
    .fromTo('#hero-image-wrapper', { scale: 0.95, opacity: 0, y: 15 }, { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' }, '-=1.2');
}

function setupScrollReveals() {
  if (typeof gsap === 'undefined') return;

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.08
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;

        if (target.id === 'products') {
          gsap.fromTo('.product-card',
            { y: 55, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' }
          );
        } else if (target.id === 'contact') {
          gsap.fromTo('#contact-container > *',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power2.out' }
          );
        }

        obs.unobserve(target);
      }
    });
  }, observerOptions);

  const sectionsToObserve = ['products', 'contact'];
  sectionsToObserve.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

// --- 8. FORM SUBMISSIONS ---
function setupFormHandlers() {
  const contactForm = document.getElementById('contact-form');
  const newsletterForm = document.getElementById('newsletter-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const message = document.getElementById('contact-message').value;

      if (!name || !email || !message) {
        showToast('Please fill out all contact fields.', true);
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending...';

      setTimeout(() => {
        showToast(`Thank you, ${name}! Your message has been sent to Zarar Perfumes.`);
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }, 1500);
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      const emailVal = emailInput.value;

      if (!emailVal) return;

      const submitBtn = newsletterForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;

      setTimeout(() => {
        showToast(`Subscribed successfully: ${emailVal}`);
        emailInput.value = '';
        submitBtn.disabled = false;
      }, 1000);
    });
  }

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      showToast('Thank you! Redirecting to secure checkout...');
      cart = [];
      saveCart();
      renderCart();
      updateCartBadge();
      setTimeout(() => {
        toggleCartDrawer(false);
      }, 1200);
    });
  }
}

// --- 9. TOAST NOTIFICATION ---
let toastTimeout;
function showToast(message, isError = false) {
  if (!toast) return;

  clearTimeout(toastTimeout);

  toast.innerHTML = `
    <div style="display:flex;align-items:center;gap:0.75rem;">
      <i data-lucide="${isError ? 'alert-circle' : 'check-circle-2'}" style="width:18px;height:18px;color:${isError ? '#e74c3c' : 'var(--gold)'};flex-shrink:0;"></i>
      <span style="font-size:0.72rem;font-weight:500;line-height:1.4;">${message}</span>
    </div>
  `;

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  toast.classList.add('show');

  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}
