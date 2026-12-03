// ============================================================
// SIRYAN ADMIN PANEL
// ============================================================
const ADMIN_DEFAULT_PASS = 'admin123';
const SESSION_TTL = 8 * 60 * 60 * 1000; // 8 hours

let products = [];
let orders = [];
let editingId = null;
let currentTab = 'dashboard';

// ===== AUTH =====
function isAuthed(){
  try {
    const t = Number(localStorage.getItem('sy_admin_session'));
    return t && (Date.now() - t < SESSION_TTL);
  } catch(e) { return false; }
}
function setSession(){
  localStorage.setItem('sy_admin_session', String(Date.now()));
}
function clearSession(){
  localStorage.removeItem('sy_admin_session');
}
function getPassword(){
  return localStorage.getItem('sy_admin_pass') || ADMIN_DEFAULT_PASS;
}
function checkPassword(input){
  return input === getPassword();
}

// ===== DATA =====
function loadData(){
  try {
    const raw = localStorage.getItem('sy_products');
    products = raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
    if (!Array.isArray(products)) products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  } catch(e) {
    products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  }
  try {
    orders = JSON.parse(localStorage.getItem('sy_orders') || '[]');
    if (!Array.isArray(orders)) orders = [];
  } catch(e) { orders = []; }
}
function persistProducts(){
  localStorage.setItem('sy_products', JSON.stringify(products));
}
function persistOrders(){
  localStorage.setItem('sy_orders', JSON.stringify(orders));
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  loadData();

  // Login form
  const loginForm = document.getElementById('login-form');
  const loginScreen = document.getElementById('login-screen');
  const adminPanel = document.getElementById('admin-panel');

  if (isAuthed()){
    loginScreen.classList.add('hidden');
    adminPanel.classList.remove('hidden');
    startPanel();
  }

  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const pass = document.getElementById('admin-pass').value;
    if (checkPassword(pass)){
      setSession();
      loginScreen.classList.add('hidden');
      adminPanel.classList.remove('hidden');
      startPanel();
    } else {
      document.getElementById('login-error').classList.add('show');
      document.getElementById('admin-pass').value = '';
    }
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    clearSession();
    location.reload();
  });
});

function startPanel(){
  loadData();
  bindTabNav();
  bindProductsTab();
  bindDiscountsTab();
  bindSettingsTab();
  renderAll();
}

// ===== TABS =====
function bindTabNav(){
  document.querySelectorAll('.admin-sidebar nav button').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      switchTab(tab);
    });
  });
}
function switchTab(tab){
  currentTab = tab;
  document.querySelectorAll('.admin-sidebar nav button').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  document.querySelectorAll('.tab-content').forEach(c => {
    c.classList.toggle('active', c.dataset.tabContent === tab);
  });
  renderAll();
}

// ===== RENDER ALL =====
function renderAll(){
  if (currentTab === 'dashboard') renderDashboard();
  else if (currentTab === 'products') renderProductsTable();
  else if (currentTab === 'discounts') renderDiscounts();
  else if (currentTab === 'orders') renderOrders();
}

// ===== DASHBOARD =====
function renderDashboard(){
  // Stats
  const revenue = orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
  const ordersCount = orders.length;
  const productsCount = products.length;
  const avg = ordersCount ? Math.round(revenue / ordersCount) : 0;

  document.getElementById('stat-revenue').textContent = '$' + revenue.toLocaleString();
  document.getElementById('stat-orders').textContent = ordersCount;
  document.getElementById('stat-products').textContent = productsCount;
  document.getElementById('stat-avg').textContent = '$' + avg.toLocaleString();

  // Chart — last 7 days
  const labels = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const now = new Date();
  const days = [];
  for (let i = 6; i >= 0; i--){
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    d.setHours(0,0,0,0);
    const end = new Date(d);
    end.setHours(23,59,59,999);
    const dayOrders = orders.filter(o => {
      const od = new Date(o.date);
      return od >= d && od <= end;
    });
    const total = dayOrders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    days.push({ label: labels[d.getDay()], total, count: dayOrders.length });
  }
  const max = Math.max(1, ...days.map(d => d.total));
  const chart = document.getElementById('sales-chart');
  chart.innerHTML = days.map(d => {
    const pct = Math.round((d.total / max) * 100);
    return `
      <div class="bar-col">
        <div class="bar-track">
          <div class="bar" style="height:${pct}%" data-value="$${d.total.toLocaleString()} (${d.count})"></div>
        </div>
        <small>${d.label}</small>
      </div>`;
  }).join('');

  // Recent orders
  const recent = orders.slice(0, 5);
  const list = document.getElementById('recent-orders-list');
  if (!recent.length){
    list.innerHTML = '<div class="empty-state">لا توجد طلبات بعد — ستظهر هنا عند إتمام عمليات الشراء</div>';
  } else {
    list.innerHTML = recent.map(o => `
      <div class="order-row">
        <span class="oid">#${String(o.id).slice(-6)}</span>
        <span class="odate">${new Date(o.date).toLocaleDateString('ar-EG', {year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})}</span>
        <span class="ototal">$${Number(o.total).toLocaleString()}</span>
        <span class="ostatus ${o.status === 'paid' ? 'paid' : 'pending'}">${o.status === 'paid' ? 'مدفوع' : 'معلق'}</span>
      </div>`).join('');
  }
}

// ===== PRODUCTS =====
function bindProductsTab(){
  document.getElementById('add-product-btn').addEventListener('click', () => openProductModal());

  // Product form
  const form = document.getElementById('product-form');
  form.addEventListener('submit', handleProductSubmit);

  document.getElementById('close-modal').addEventListener('click', closeProductModal);
  document.getElementById('cancel-modal').addEventListener('click', closeProductModal);

  // Close on backdrop
  document.getElementById('product-modal').addEventListener('click', e => {
    if (e.target.id === 'product-modal') closeProductModal();
  });
}

function renderProductsTable(){
  const tbody = document.querySelector('#products-table tbody');
  if (!tbody) return;
  if (!products.length){
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;padding:40px;color:var(--ink-400)">لا توجد منتجات — أضف منتجك الأول</td></tr>';
    return;
  }
  tbody.innerHTML = products.map((p, i) => {
    const disc = Number(p.discount) || 0;
    const finalPrice = getFinalPrice(p);
    const thumb = p.image
      ? `<img src="${p.image}" alt="" onerror="this.parentNode.textContent='${p.icon || '📦'}'">`
      : (p.icon || '📦');
    const discPill = disc > 0
      ? `<span class="discount-pill">-${disc}%</span>`
      : `<span class="discount-pill none">—</span>`;
    return `
      <tr data-id="${p.id}">
        <td>${i + 1}</td>
        <td><div class="thumb">${thumb}</div></td>
        <td>
          <div class="pname">${p.name}</div>
          <div class="pbrand">${p.brand || '—'}</div>
        </td>
        <td>${CATEGORIES[p.category]?.name || p.category}</td>
        <td class="pprice">
          ${disc > 0 ? `<s>$${Number(p.price).toLocaleString()}</s>$${finalPrice.toLocaleString()}` : `$${Number(p.price).toLocaleString()}`}
        </td>
        <td>${discPill}</td>
        <td><span class="status-pill ${p.condition}">${p.condition === 'new' ? 'جديد' : 'مستعمل'}</span></td>
        <td>
          <button class="toggle-btn ${p.isNew ? 'on' : ''}" data-action="toggle-new" data-id="${p.id}" title="عرض كمنتج جديد"></button>
        </td>
        <td>
          <div class="actions-cell">
            <button class="icon-btn" data-action="edit" data-id="${p.id}" title="تعديل">✏️</button>
            <button class="icon-btn danger" data-action="delete" data-id="${p.id}" title="حذف">🗑️</button>
          </div>
        </td>
      </tr>`;
  }).join('');

  tbody.querySelectorAll('button[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      if (action === 'edit') openProductModal(id);
      else if (action === 'delete') deleteProduct(id);
      else if (action === 'toggle-new') toggleNew(id);
    });
  });
}

function toggleNew(id){
  const p = products.find(x => x.id === id);
  if (!p) return;
  p.isNew = !p.isNew;
  persistProducts();
  renderProductsTable();
}

function deleteProduct(id){
  const p = products.find(x => x.id === id);
  if (!p) return;
  if (!confirm(`هل أنت متأكد من حذف "${p.name}"؟`)) return;
  products = products.filter(x => x.id !== id);
  persistProducts();
  renderProductsTable();
}

function openProductModal(id){
  editingId = id || null;
  const modal = document.getElementById('product-modal');
  const form = document.getElementById('product-form');
  const title = document.getElementById('modal-title');

  if (id){
    const p = products.find(x => x.id === id);
    if (!p) return;
    title.textContent = 'تعديل المنتج';
    form.elements.id.value = p.id;
    form.elements.name.value = p.name || '';
    form.elements.brand.value = p.brand || '';
    form.elements.category.value = p.category || 'laptops';
    form.elements.price.value = p.price || 0;
    form.elements.discount.value = p.discount || 0;
    form.elements.condition.value = p.condition || 'new';
    form.elements.icon.value = p.icon || '📦';
    form.elements.image.value = p.image || '';
    form.elements.specs.value = p.specs || '';
    form.elements.rating.value = p.rating || 5;
    form.elements.isNew.checked = !!p.isNew;
    form.elements.isFeatured.checked = !!p.isFeatured;
    form.elements.id.readOnly = true;
  } else {
    title.textContent = 'إضافة منتج جديد';
    form.reset();
    form.elements.id.value = 'P' + Date.now().toString(36).toUpperCase();
    form.elements.rating.value = 5;
    form.elements.category.value = 'laptops';
    form.elements.condition.value = 'new';
    form.elements.discount.value = 0;
    form.elements.id.readOnly = false;
  }
  modal.classList.remove('hidden');
}

function closeProductModal(){
  document.getElementById('product-modal').classList.add('hidden');
  editingId = null;
}

function handleProductSubmit(e){
  e.preventDefault();
  const form = e.target;
  const data = {
    id: form.elements.id.value.trim(),
    name: form.elements.name.value.trim(),
    brand: form.elements.brand.value.trim(),
    category: form.elements.category.value,
    price: Number(form.elements.price.value),
    discount: Math.min(100, Math.max(0, Number(form.elements.discount.value) || 0)),
    condition: form.elements.condition.value,
    date: new Date().toISOString().slice(0,10),
    icon: form.elements.icon.value.trim() || '📦',
    image: form.elements.image.value.trim(),
    specs: form.elements.specs.value.trim(),
    rating: Math.min(5, Math.max(1, Number(form.elements.rating.value) || 5)),
    g1: 'rgba(56,189,248,.35)',
    isNew: form.elements.isNew.checked,
    isFeatured: form.elements.isFeatured.checked
  };

  if (!data.name || !data.id || !data.price){
    alert('يرجى ملء الحقول المطلوبة (الرقم، الاسم، السعر)');
    return;
  }

  if (editingId){
    const idx = products.findIndex(p => p.id === editingId);
    if (idx > -1){
      const existingDate = products[idx].date;
      products[idx] = { ...products[idx], ...data, date: existingDate };
    }
  } else {
    if (products.some(p => p.id === data.id)){
      alert('رقم المنتج مستخدم بالفعل');
      return;
    }
    products.unshift(data);
  }

  persistProducts();
  closeProductModal();
  renderProductsTable();
}

// ===== DISCOUNTS =====
function bindDiscountsTab(){
  // nothing to bind globally; inputs bound in render
}

function renderDiscounts(){
  const wrap = document.getElementById('discounts-list');
  if (!wrap) return;
  if (!products.length){
    wrap.innerHTML = '<div class="empty-state">لا توجد منتجات</div>';
    return;
  }
  wrap.innerHTML = products.map(p => {
    const disc = Number(p.discount) || 0;
    return `
      <div class="discount-item">
        <div class="thumb" style="width:36px;height:36px;border-radius:8px;background:var(--paper-2);display:grid;place-items:center;font-size:1.1rem">${p.icon || '📦'}</div>
        <div class="dinfo">
          <div class="dname">${p.name}</div>
          <div class="dbrand">${p.brand} · $${Number(p.price).toLocaleString()}</div>
        </div>
        <input type="number" class="dinput" data-id="${p.id}" min="0" max="100" value="${disc}" placeholder="0">
        <span style="font-family:var(--font-display);font-weight:700;font-size:.82rem;color:var(--ink-500)">%</span>
      </div>`;
  }).join('');

  wrap.querySelectorAll('.dinput').forEach(inp => {
    inp.addEventListener('input', e => {
      const id = e.target.dataset.id;
      const val = Math.min(100, Math.max(0, Number(e.target.value) || 0));
      const p = products.find(x => x.id === id);
      if (p){ p.discount = val; persistProducts(); }
    });
    inp.addEventListener('change', e => {
      e.target.value = Math.min(100, Math.max(0, Number(e.target.value) || 0));
    });
  });
}

// ===== ORDERS =====
function renderOrders(){
  const wrap = document.getElementById('orders-list');
  if (!wrap) return;
  if (!orders.length){
    wrap.innerHTML = '<div class="empty-state">لا توجد طلبات بعد<br><small style="display:block;margin-top:8px;color:var(--ink-400)">ستظهر هنا بعد إتمام أي عملية شراء من المتجر</small></div>';
    return;
  }
  wrap.innerHTML = orders.map(o => {
    const itemsCount = o.items?.reduce((s, i) => s + i.qty, 0) || 0;
    return `
      <div class="order-row" style="grid-template-columns:auto 1fr auto auto auto;padding:14px">
        <span class="oid">#${String(o.id).slice(-6)}</span>
        <span class="odate">
          ${new Date(o.date).toLocaleDateString('ar-EG', {year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})}
          <br><small style="color:var(--ink-500)">${itemsCount} منتج · ${o.payment || 'شام كاش'}</small>
        </span>
        <span class="ototal">$${Number(o.total).toLocaleString()}</span>
        <span class="ostatus ${o.status === 'paid' ? 'paid' : 'pending'}">${o.status === 'paid' ? 'مدفوع' : 'معلق'}</span>
        <button class="icon-btn danger" data-order="${o.id}" title="حذف الطلب">❌</button>
      </div>`;
  }).join('');

  wrap.querySelectorAll('button[data-order]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.order;
      if (!confirm('حذف هذا الطلب نهائياً؟')) return;
      orders = orders.filter(o => o.id !== id);
      persistOrders();
      renderOrders();
    });
  });
}

// ===== SETTINGS =====
function bindSettingsTab(){
  const changePassBtn = document.getElementById('change-pass-btn');
  if (changePassBtn){
    changePassBtn.addEventListener('click', () => {
      const inp = document.getElementById('new-pass');
      const v = inp.value.trim();
      if (v.length < 4){ alert('كلمة المرور يجب أن تكون 4 أحرف على الأقل'); return; }
      localStorage.setItem('sy_admin_pass', v);
      inp.value = '';
      alert('✅ تم تحديث كلمة المرور');
    });
  }

  const resetProductsBtn = document.getElementById('reset-products-btn');
  if (resetProductsBtn){
    resetProductsBtn.addEventListener('click', () => {
      if (!confirm('سيتم استعادة المنتجات الافتراضية وحذف كل التعديلات. متابعة؟')) return;
      resetProducts();
      loadData();
      alert('✅ تم استعادة المنتجات الافتراضية');
      renderAll();
    });
  }

  const clearOrdersBtn = document.getElementById('clear-orders-btn');
  if (clearOrdersBtn){
    clearOrdersBtn.addEventListener('click', () => {
      if (!confirm('سيتم حذف جميع الطلبات نهائياً. متابعة؟')) return;
      orders = [];
      persistOrders();
      alert('✅ تم حذف جميع الطلبات');
      renderAll();
    });
  }

  const exportBtn = document.getElementById('export-btn');
  if (exportBtn){
    exportBtn.addEventListener('click', () => {
      const data = { products, orders, exportedAt: new Date().toISOString() };
      const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `siryan-backup-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  const importInput = document.getElementById('import-file');
  if (importInput){
    importInput.addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
          if (data.products && Array.isArray(data.products)){
            products = data.products;
            persistProducts();
          }
          if (data.orders && Array.isArray(data.orders)){
            orders = data.orders;
            persistOrders();
          }
          alert('✅ تم استيراد البيانات');
          renderAll();
        } catch(err) {
          alert('❌ ملف غير صالح');
        }
      };
      reader.readAsText(file);
    });
  }
}