// ===== DATA PRODUK =====
const products = [
  { id:1, name:'Laptop Gaming ASUS ROG Strix G15', cat:'Elektronik', emoji:'💻', price:12499000, old:15999000, rating:4.9, sold:1234, badge:'sale', desc:'Laptop gaming bertenaga AMD Ryzen 9, GPU RTX 4070, layar 144Hz, RAM 16GB DDR5. Performa ekstrem untuk gaming dan kreator konten.' },
  { id:2, name:'iPhone 15 Pro Max 256GB', cat:'Elektronik', emoji:'📱', price:18999000, old:21999000, rating:4.8, sold:890, badge:'hot', desc:'Smartphone flagship Apple terbaru dengan chip A17 Pro, kamera 48MP ProRes, dan titanium frame yang kokoh.' },
  { id:3, name:'Nike Air Max 270 React', cat:'Fashion', emoji:'👟', price:1449000, old:1899000, rating:4.7, sold:2341, badge:'sale', desc:'Sepatu lari dengan teknologi Air Max terbesar yang pernah ada. Nyaman, ringan, dan stylish untuk aktivitas sehari-hari.' },
  { id:4, name:'Mie Ayam Geprek Spesial', cat:'Makanan', emoji:'🍜', price:35000, old:45000, rating:4.6, sold:5678, badge:'new', desc:'Mie ayam segar dengan topping geprek crispy, bakso jumbo, dan kuah kaldu ayam kampung yang gurih.' },
  { id:5, name:'Sepatu Futsal Specs Barricada', cat:'Olahraga', emoji:'⚽', price:459000, old:599000, rating:4.5, sold:789, badge:'sale', desc:'Sepatu futsal lokal terbaik dengan grip outsole optimal untuk lapangan indoor maupun outdoor.' },
  { id:6, name:'Sony WH-1000XM5 Headphones', cat:'Elektronik', emoji:'🎧', price:4299000, old:5499000, rating:4.9, sold:567, badge:'hot', desc:'Headphone premium dengan noise canceling terbaik di kelasnya, baterai 30 jam, dan suara Hi-Res Audio.' },
  { id:7, name:'Dress Batik Kencana Ungu', cat:'Fashion', emoji:'👗', price:249000, old:399000, rating:4.8, sold:1567, badge:'sale', desc:'Dress batik modern motif kencana ungu, bahan katun halus, tersedia ukuran S-XXL.' },
  { id:8, name:'Kopi Arabika Flores Manggarai', cat:'Makanan', emoji:'☕', price:89000, old:120000, rating:4.9, sold:3456, badge:'new', desc:'Single origin kopi arabika dari Flores Manggarai, proses natural, profil rasa fruity dan bright acidity.' },
  { id:9, name:'Raket Badminton Yonex Astrox 88D', cat:'Olahraga', emoji:'🏸', price:1899000, old:2299000, rating:4.7, sold:456, badge:'sale', desc:'Raket badminton profesional seri Astrox untuk permainan serangan, teknologi rotational generator.' },
  { id:10, name:'Tanaman Hias Monstera Deliciosa', cat:'Rumah', emoji:'🪴', price:185000, old:250000, rating:4.8, sold:789, badge:'new', desc:'Monstera Deliciosa atau philodendron split leaf, tanaman hias indoor populer dengan daun berlubang unik.' },
  { id:11, name:'Vitamin C 1000mg Effervescent', cat:'Kesehatan', emoji:'💊', price:65000, old:85000, rating:4.6, sold:4567, badge:'hot', desc:'Suplemen Vitamin C 1000mg dengan tambahan zinc, rasa jeruk segar, 10 tablet effervescent.' },
  { id:12, name:'Serum Niacinamide 10% + Zinc', cat:'Kecantikan', emoji:'💄', price:89000, old:129000, rating:4.7, sold:2345, badge:'sale', desc:'Serum wajah niacinamide 10% dan zinc 1% untuk mengurangi pori, mencerahkan, dan mengontrol minyak.' },
];

let cart = [];
let wishlist = [];
let currentProductId = null;
let detailQty = 1;

// ===== RENDER PRODUK =====
function renderProductCard(p, showWishlistBtn=true) {
  const inWishlist = wishlist.includes(p.id);
  const badgeHTML = p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge==='sale'?`-${Math.round((1-p.price/p.old)*100)}%`:p.badge.toUpperCase()}</span>` : '';
  return `
    <div class="product-card">
      <div class="product-img">
        ${badgeHTML}
        ${p.emoji}
        <div class="product-wishlist ${inWishlist?'active':''}" onclick="toggleWishlist(${p.id},this)" title="Wishlist">
          <i class="fa fa-heart"></i>
        </div>
      </div>
      <div class="product-body">
        <div class="product-category">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating"><span class="stars">★★★★★</span> ${p.rating} <span>(${p.sold.toLocaleString('id')})</span></div>
        <div class="product-price">
          <span class="price-now">Rp${p.price.toLocaleString('id')}</span>
          ${p.old?`<span class="price-old">Rp${p.old.toLocaleString('id')}</span>`:''}
        </div>
        <button class="btn-add-cart" onclick="addToCart(${p.id})"><i class="fa fa-cart-plus"></i> Tambah</button>
        <div style="margin-top:6px"><button style="width:100%;background:none;border:1px solid var(--gray-200);border-radius:8px;padding:7px;font-size:12px;color:var(--gray-600);cursor:pointer" onclick="openDetail(${p.id})"><i class="fa fa-eye"></i> Lihat Detail</button></div>
      </div>
    </div>`;
}

function initHome() {
  document.getElementById('home-products').innerHTML = products.slice(0,6).map(p=>renderProductCard(p)).join('');
  document.getElementById('home-recommend').innerHTML = products.slice(6,12).map(p=>renderProductCard(p)).join('');
}

function initShop(filtered=products) {
  document.getElementById('shop-products').innerHTML = filtered.map(p=>renderProductCard(p)).join('');
  document.getElementById('product-count').textContent = filtered.length;
}

// ===== NAVIGASI =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+page).classList.add('active');
  if(page==='home') initHome();
  if(page==='shop') initShop();
  if(page==='cart') renderCart();
  if(page==='checkout') renderCheckout();
  if(page==='wishlist') renderWishlist();
  window.scrollTo({top:0,behavior:'smooth'});
}

function setActiveNav(el) {
  document.querySelectorAll('.nav-link').forEach(n=>n.classList.remove('active'));
  el.classList.add('active');
}

// ===== CART =====
function addToCart(id) {
  const p = products.find(x=>x.id===id);
  const existing = cart.find(x=>x.id===id);
  if(existing) existing.qty++;
  else cart.push({...p, qty:1});
  updateCartCount();
  showToast(`${p.emoji} ${p.name.slice(0,30)}... ditambahkan ke keranjang!`, 'success');
}

function updateCartCount() {
  const total = cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cart-count').textContent = total;
}

function renderCart() {
  const el = document.getElementById('cart-content');
  if(!cart.length) {
    el.innerHTML = `<div class="empty"><i class="fa fa-shopping-cart"></i><h3>Keranjang masih kosong</h3><p>Yuk, mulai tambahkan produk pilihanmu!</p><button class="btn-primary" onclick="showPage('shop')">Mulai Belanja</button></div>`;
    document.getElementById('subtotal').textContent='Rp0';
    document.getElementById('total-price').textContent='Rp0';
    return;
  }
  el.innerHTML = `<div class="cart-items">${cart.map(item=>`
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-meta">Kategori: ${item.cat}</div>
        <div class="qty-ctrl">
          <button onclick="changeQty(${item.id},-1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <div class="cart-item-right">
        <button class="btn-remove" onclick="removeFromCart(${item.id})" title="Hapus"><i class="fa fa-trash"></i></button>
        <div class="cart-item-price">Rp${(item.price*item.qty).toLocaleString('id')}</div>
      </div>
    </div>`).join('')}</div>`;
  updateCartSummary();
}

function changeQty(id, delta) {
  const item = cart.find(x=>x.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) removeFromCart(id);
  else { updateCartCount(); renderCart(); }
}

function removeFromCart(id) {
  cart = cart.filter(x=>x.id!==id);
  updateCartCount();
  renderCart();
  showToast('Produk dihapus dari keranjang','error');
}

function updateCartSummary() {
  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const shipping = cart.length?15000:0;
  document.getElementById('subtotal').textContent='Rp'+subtotal.toLocaleString('id');
  document.getElementById('shipping-cost').textContent='Rp'+shipping.toLocaleString('id');
  document.getElementById('total-price').textContent='Rp'+(subtotal+shipping).toLocaleString('id');
}

function applyVoucher() {
  const code = document.getElementById('voucher-field').value.trim().toUpperCase();
  if(code==='HEMAT50') { document.getElementById('voucher-disc').textContent='-Rp50.000'; showToast('Voucher HEMAT50 berhasil dipakai! Diskon Rp50.000','success'); }
  else if(code==='GRATIS10') { showToast('Voucher GRATIS10 berhasil dipakai! Gratis ongkir','success'); }
  else showToast('Kode voucher tidak valid','error');
}

// ===== CHECKOUT =====
function renderCheckout() {
  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const el = document.getElementById('checkout-items');
  el.innerHTML = cart.map(i=>`<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span style="font-size:24px">${i.emoji}</span><div style="flex:1"><div style="font-size:13px;font-weight:500">${i.name.slice(0,30)}...</div><div style="font-size:12px;color:var(--gray-400)">${i.qty} x Rp${i.price.toLocaleString('id')}</div></div></div>`).join('');
  document.getElementById('co-subtotal').textContent='Rp'+subtotal.toLocaleString('id');
  document.getElementById('co-total').textContent='Rp'+(subtotal+15000).toLocaleString('id');
}

function selectPayment(el) {
  document.querySelectorAll('.payment-opt').forEach(x=>x.classList.remove('selected'));
  el.classList.add('selected');
}

function selectDelivery(el) {
  document.querySelectorAll('.delivery-opt').forEach(x=>x.classList.remove('selected'));
  el.classList.add('selected');
}

function placeOrder() {
  cart=[];
  updateCartCount();
  showToast('🎉 Pesanan berhasil dibuat! Terima kasih telah berbelanja di ShopEasy!','success');
  showPage('profile');
  switchProfileMenu(null,'profile-orders');
}

// ===== WISHLIST =====
function toggleWishlist(id, btn) {
  const p=products.find(x=>x.id===id);
  if(wishlist.includes(id)) {
    wishlist=wishlist.filter(x=>x!==id);
    btn.classList.remove('active');
    showToast(`${p.name.slice(0,25)}... dihapus dari wishlist`,'error');
  } else {
    wishlist.push(id);
    btn.classList.add('active');
    showToast(`${p.emoji} ${p.name.slice(0,25)}... ditambahkan ke wishlist!`,'success');
  }
  document.getElementById('wishlist-count').textContent=wishlist.length;
  if(document.getElementById('page-wishlist').classList.contains('active')) renderWishlist();
}

function renderWishlist() {
  const items=products.filter(p=>wishlist.includes(p.id));
  document.getElementById('wishlist-empty').style.display=items.length?'none':'block';
  document.getElementById('wishlist-content').innerHTML=items.map(p=>renderProductCard(p)).join('');
}

// ===== DETAIL =====
function openDetail(id) {
  currentProductId=id; detailQty=1;
  const p=products.find(x=>x.id===id);
  document.getElementById('detail-name').textContent=p.name;
  document.getElementById('detail-price').textContent='Rp'+p.price.toLocaleString('id');
  document.getElementById('detail-old-price').textContent=p.old?'Rp'+p.old.toLocaleString('id'):'';
  document.getElementById('detail-img').textContent=p.emoji;
  document.getElementById('detail-breadcrumb').textContent=p.name.slice(0,30)+'...';
  document.getElementById('detail-desc').textContent=p.desc;
  document.getElementById('detail-qty').textContent=1;
  document.querySelectorAll('.thumb').forEach((t,i)=>{ t.textContent=[p.emoji,'🔧','📋','⭐'][i]; t.classList.toggle('active',i===0); });
  showPage('detail');
}

function changeThumb(btn, emoji) {
  document.querySelectorAll('.thumb').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('detail-img').textContent=emoji;
}

function changeDetailQty(d) {
  detailQty=Math.max(1,Math.min(99,detailQty+d));
  document.getElementById('detail-qty').textContent=detailQty;
}

function addCurrentToCart() {
  if(!currentProductId) return;
  const p=products.find(x=>x.id===currentProductId);
  for(let i=0;i<detailQty;i++){
    const existing=cart.find(x=>x.id===currentProductId);
    if(existing) existing.qty++;
    else cart.push({...p,qty:1});
  }
  updateCartCount();
  showToast(`✅ ${p.emoji} ${detailQty}x ${p.name.slice(0,25)}... ditambahkan ke keranjang!`,'success');
}

function buyNow() {
  addCurrentToCart();
  showPage('cart');
}

function selectOpt(btn) {
  const parent=btn.parentElement;
  parent.querySelectorAll('.opt-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}

// ===== PROFIL =====
function switchProfileMenu(el, section) {
  document.querySelectorAll('.profile-menu-item').forEach(i=>i.classList.remove('active'));
  if(el) el.classList.add('active');
  ['profile-info','profile-orders','profile-address','profile-payment','profile-voucher'].forEach(s=>{
    const el=document.getElementById(s);
    if(el) el.style.display=(s===section)?'block':'none';
  });
}

// ===== TABS =====
function switchTab(tabEl, contentId) {
  const parent=tabEl.parentElement;
  parent.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  tabEl.classList.add('active');
  const contents=document.querySelectorAll(`#${contentId}, #tab-desc, #tab-spec, #tab-review`);
  document.querySelectorAll('#tab-desc,#tab-spec,#tab-review').forEach(c=>c.classList.remove('active'));
  document.getElementById(contentId).classList.add('active');
}

// ===== FILTER & SORT =====
function filterCat(cat) {
  const filtered=cat==='Semua'?products:products.filter(p=>p.cat===cat);
  showPage('shop');
  setTimeout(()=>initShop(filtered),50);
}

function sortProducts(val) {
  let sorted=[...products];
  if(val==='price-low') sorted.sort((a,b)=>a.price-b.price);
  else if(val==='price-high') sorted.sort((a,b)=>b.price-a.price);
  else if(val==='rating') sorted.sort((a,b)=>b.rating-a.rating);
  else if(val==='sold') sorted.sort((a,b)=>b.sold-a.sold);
  initShop(sorted);
}

function updatePriceRange(val) {
  document.getElementById('price-label').textContent='Rp'+Number(val).toLocaleString('id');
}

function setView(type, btn) {
  document.querySelectorAll('.view-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const grid=document.getElementById('shop-products');
  grid.style.gridTemplateColumns=type==='list'?'1fr':'repeat(auto-fill,minmax(200px,1fr))';
}

// ===== SEARCH =====
function handleSearch(val) { if(!val.trim()) return; }
function doSearch() {
  const val=document.getElementById('search-input').value.trim().toLowerCase();
  if(!val) return;
  const filtered=products.filter(p=>p.name.toLowerCase().includes(val)||p.cat.toLowerCase().includes(val));
  showPage('shop');
  setTimeout(()=>initShop(filtered),50);
}
document.getElementById('search-input').addEventListener('keydown',e=>{if(e.key==='Enter') doSearch();});

// ===== TOAST =====
function showToast(msg, type='') {
  const el=document.createElement('div');
  el.className=`toast ${type}`;
  el.innerHTML=`<i class="fa fa-${type==='success'?'check-circle':type==='error'?'times-circle':'info-circle'}"></i> ${msg}`;
  document.getElementById('toast-container').appendChild(el);
  setTimeout(()=>el.remove(), 3200);
}

// ===== INIT =====
initHome();