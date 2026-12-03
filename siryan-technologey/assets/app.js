// ============ CART ============
function getCart(){
  try { return JSON.parse(localStorage.getItem('sy_cart') || '[]'); }
  catch(e){ return []; }
}
function saveCart(c){
  localStorage.setItem('sy_cart', JSON.stringify(c));
  updateCartCount();
}
function updateCartCount(){
  const el = document.getElementById('cart-count');
  if (el) el.textContent = getCart().length;
}
function addToCart(id){
  if (!PRODUCTS.find(p => p.id === id)) return;
  const cart = getCart();
  cart.push(id);
  saveCart(cart);
  toast('✅ تمت الإضافة إلى السلة');
}
function removeFromCart(id){
  const cart = getCart();
  const i = cart.indexOf(id);
  if (i > -1) cart.splice(i, 1);
  saveCart(cart);
}
function toast(msg){
  let t = document.getElementById('toast');
  if (!t){
    t = document.createElement('div');
    t.id = 'toast';
    t.style.cssText = 'position:fixed;bottom:100px;right:50%;transform:translateX(50%);padding:12px 22px;border-radius:12px;background:#111827;color:#fff;font-weight:800;z-index:999;box-shadow:0 16px 40px rgba(15,23,42,.2);transition:.3s;opacity:0;pointer-events:none;font-family:var(--font-display);font-size:.9rem';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = '1';
  t.style.transform = 'translateX(50%) translateY(-10px)';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateX(50%)';
  }, 2000);
}

// ============ NAV + SOCIAL ============
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));

  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  updateCartCount();
  document.querySelectorAll('.cart-btn').forEach(b => {
    b.addEventListener('click', () => { location.href = 'cart.html'; });
  });

  const ICONS = {
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073C0 18.063 4.388 23.027 10.125 23.927v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.063 24 12.073z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/></svg>'
  };
  document.querySelectorAll('.social a').forEach(a => {
    const t = ((a.title || '') + ' ' + (a.getAttribute('href') || '')).toLowerCase();
    for (const [k, svg] of Object.entries(ICONS)){
      if (t.includes(k)) { a.innerHTML = svg; break; }
    }
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  if (document.getElementById('shop-root')) initShop();
  if (document.getElementById('cart-items')) initCartPage();
});

// ============ SHOP ============
function productCard(p){
  const price = Number(p.price) || 0;
  const discount = Number(p.discount) || 0;
  const finalPrice = getFinalPrice(p);
  const hasDiscount = discount > 0;

  let badges = '';
  if (p.isNew) badges += '<span class="product-badge isNew">جديد ✨</span>';
  else badges += `<span class="product-badge ${p.condition}">${p.condition === 'new' ? 'جديد' : 'مستعمل'}</span>`;
  if (hasDiscount) badges += `<span class="discount-badge">-${discount}%</span>`;

  const visual = p.image
    ? `<img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><span class="product-icon" style="display:none">${p.icon || '📦'}</span>`
    : `<span class="product-icon">${p.icon || '📦'}</span>`;

  const priceHtml = hasDiscount
    ? `<div class="product-price-wrap"><span class="product-price">$${finalPrice.toLocaleString()}</span><s class="product-price-old">$${price.toLocaleString()}</s></div>`
    : `<div class="product-price">$${price.toLocaleString()}</div>`;

  return `
  <div class="product-card reveal" data-id="${p.id}">
    <div class="product-visual" style="--g1:${p.g1 || 'rgba(56,189,248,.35)'}">
      ${badges}
      ${visual}
    </div>
    <div class="product-info">
      <div class="product-brand">${p.brand || ''}</div>
      <h3 class="product-name">${p.name || ''}</h3>
      <p class="product-specs">${p.specs || ''}</p>
      <div class="product-footer">
        ${priceHtml}
        <button type="button" class="add-cart" data-id="${p.id}">أضف للسلة</button>
      </div>
    </div>
  </div>`;
}

function filterAndSort(list, { query, sort, cond }){
  let out = list.slice();
  if (query && query.trim()){
    const q = query.trim().toLowerCase();
    out = out.filter(p =>
      (p.name + ' ' + p.brand + ' ' + p.specs).toLowerCase().includes(q)
    );
  }
  if (cond && cond !== 'all') out = out.filter(p => p.condition === cond);
  switch (sort) {
    case 'price-desc': out.sort((a,b) => b.price - a.price); break;
    case 'price-asc':  out.sort((a,b) => a.price - b.price); break;
    case 'oldest':     out.sort((a,b) => new Date(a.date) - new Date(b.date)); break;
    default:           out.sort((a,b) => new Date(b.date) - new Date(a.date));
  }
  return out;
}

function renderGrid(gridEl, list){
  if (!gridEl) return;
  if (!list.length){
    gridEl.innerHTML = `<div class="empty"><div class="ico">🔍</div><p>لا توجد نتائج مطابقة لبحثك</p></div>`;
    return;
  }
  gridEl.innerHTML = list.map(productCard).join('');
  gridEl.querySelectorAll('.add-cart').forEach(b => {
    b.addEventListener('click', () => addToCart(b.dataset.id));
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  gridEl.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

function initShop(){
  const sections = Array.from(document.querySelectorAll('.category-section'));
  if (!sections.length) return;

  const masterSearch = document.querySelector('.master-search');
  const masterType   = document.querySelector('.master-type');
  const masterSort   = document.querySelector('.master-sort');
  const masterCond   = document.querySelector('.master-cond');

  const state = sections.map(sec => {
    const cat = sec.dataset.cat;
    const grid = sec.querySelector('.products-grid');
    const search = sec.querySelector('.section-search');
    const sort = sec.querySelector('.section-sort');
    const cond = sec.querySelector('.section-cond');
    const countEl = sec.querySelector('.count');

    function draw(){
      const list = filterAndSort(
        PRODUCTS.filter(p => p.category === cat),
        { query: search.value, sort: sort.value, cond: cond.value }
      );
      renderGrid(grid, list);
      if (countEl) countEl.textContent = `${list.length} منتج`;
    }
    search.addEventListener('input', draw);
    sort.addEventListener('change', draw);
    cond.addEventListener('change', draw);
    draw();
    return { sec, cat, search, sort, cond, draw };
  });

  if (masterSearch) masterSearch.addEventListener('input', e => {
    state.forEach(s => {
      if (s.sec.style.display !== 'none'){
        s.search.value = e.target.value;
        s.draw();
      }
    });
  });
  if (masterSort) masterSort.addEventListener('change', e => {
    state.forEach(s => {
      if (s.sec.style.display !== 'none'){
        s.sort.value = e.target.value;
        s.draw();
      }
    });
  });
  if (masterCond) masterCond.addEventListener('change', e => {
    state.forEach(s => {
      if (s.sec.style.display !== 'none'){
        s.cond.value = e.target.value;
        s.draw();
      }
    });
  });
  if (masterType) masterType.addEventListener('change', e => {
    const val = e.target.value;
    state.forEach(s => {
      s.sec.style.display = (val === 'all' || s.cat === val) ? '' : 'none';
    });
  });
}

// ============ CART PAGE ============
function getCartItems(){
  const counts = {};
  getCart().forEach(id => { counts[id] = (counts[id] || 0) + 1; });
  return Object.entries(counts).map(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return null;
    return { ...p, qty, finalPrice: getFinalPrice(p) };
  }).filter(Boolean);
}

function saveOrder(order){
  try {
    const orders = JSON.parse(localStorage.getItem('sy_orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('sy_orders', JSON.stringify(orders));
    return true;
  } catch(e) { return false; }
}

function initCartPage(){
  const wrap = document.getElementById('cart-items');
  const subEl = document.getElementById('subtotal');
  const totEl = document.getElementById('total');
  if (!wrap) return;

  function render(){
    const items = getCartItems();
    if (!items.length){
      wrap.innerHTML = `
        <div class="empty-cart">
          <div class="ico">🧺</div>
          <h3>سلتك فارغة</h3>
          <p>ابدأ التسوق وأضف منتجاتك المفضلة</p>
          <a href="shop.html" class="btn btn-primary">تصفح المتجر</a>
        </div>`;
      if (subEl) subEl.textContent = '$0';
      if (totEl) totEl.textContent = '$0';
      const qrBox = document.getElementById('qr-box');
      if (qrBox) qrBox.innerHTML = '';
      return;
    }
    wrap.innerHTML = items.map(p => {
      const hasDisc = Number(p.discount) > 0;
      const priceLine = hasDisc
        ? `<div class="price">$${(p.finalPrice * p.qty).toLocaleString()}<br><s style="font-size:.7rem;color:var(--ink-400);font-weight:600">$${(p.price * p.qty).toLocaleString()}</s></div>`
        : `<div class="price">$${(p.price * p.qty).toLocaleString()}</div>`;
      return `
      <div class="cart-item">
        <div class="thumb">${p.icon || '📦'}</div>
        <div class="info">
          <div class="name">${p.name}</div>
          <div class="meta">${p.brand} · ${p.specs}</div>
        </div>
        <div class="qty">
          <button type="button" data-act="dec" data-id="${p.id}">−</button>
          <span>${p.qty}</span>
          <button type="button" data-act="inc" data-id="${p.id}">+</button>
        </div>
        ${priceLine}
        <button type="button" class="remove" data-act="rm" data-id="${p.id}" title="إزالة">✕</button>
      </div>`;
    }).join('');

    const total = items.reduce((s, p) => s + p.finalPrice * p.qty, 0);
    if (subEl) subEl.textContent = '$' + total.toLocaleString();
    if (totEl) totEl.textContent = '$' + total.toLocaleString();

    const qrBox = document.getElementById('qr-box');
    if (qrBox){
      const data = encodeURIComponent('ShamCash|order=' + Date.now() + '|amount=' + total + '|USD');
      qrBox.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${data}" alt="QR Sham Cash" width="160" height="160" loading="lazy">`;
    }

    wrap.querySelectorAll('button[data-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const act = btn.dataset.act;
        if (act === 'rm'){
          const cart = getCart().filter(x => x !== id);
          saveCart(cart);
        } else if (act === 'inc') addToCart(id);
        else if (act === 'dec') removeFromCart(id);
        render();
      });
    });
  }
  render();

  document.querySelectorAll('.pay-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pay-tabs button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      document.getElementById('pay-qr').classList.toggle('hidden', tab !== 'qr');
      document.getElementById('pay-code').classList.toggle('hidden', tab !== 'code');
    });
  });

  const codeInput = document.getElementById('sham-code');
  if (codeInput){
    codeInput.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 16);
      e.target.value = v.replace(/(.{4})/g, '$1-').replace(/-$/, '');
    });
  }

  const payBtn = document.getElementById('pay-now');
  if (payBtn) payBtn.addEventListener('click', () => {
    const items = getCartItems();
    if (!items.length){ toast('السلة فارغة'); return; }
    const code = (codeInput?.value || '').replace(/\D/g, '');
    if (code.length !== 16){ toast('❌ يجب إدخال 16 رقم'); return; }
    const total = items.reduce((s, p) => s + p.finalPrice * p.qty, 0);
    payBtn.disabled = true;
    payBtn.textContent = '⏳ جاري التحقق...';

    setTimeout(() => {
      const order = {
        id: 'ORD-' + Date.now(),
        date: new Date().toISOString(),
        items: items.map(it => ({
          id: it.id, name: it.name, brand: it.brand,
          price: it.price, finalPrice: it.finalPrice,
          discount: it.discount || 0, qty: it.qty
        })),
        total,
        payment: 'sham-cash',
        status: 'paid'
      };
      saveOrder(order);
      toast(`✅ تم استلام طلبك #${order.id.slice(-6)} بمبلغ $${total.toLocaleString()}`);
      saveCart([]);
      render();
      payBtn.disabled = false;
      payBtn.textContent = 'ادفع الآن';
    }, 1200);
  });
}