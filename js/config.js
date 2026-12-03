/* ===== CONFIG ===== */
let _incomingOAuthCode = null;
try {
  const _s = window.location.search || '';
  const _h = window.location.hash || '';
  _incomingOAuthCode = new URLSearchParams(_s).get('code');
  if(!_incomingOAuthCode && _h.includes('code=')){
    const _q = _h.split('?')[1] || _h.replace(/^#/, '');
    _incomingOAuthCode = new URLSearchParams(_q).get('code');
  }
} catch(e){}

try {
  localStorage.removeItem('tt_confirming_details');
  localStorage.removeItem('tt_oauth_in_flight');
} catch(e){}

const _isOAuthIncoming = !!(
  _incomingOAuthCode ||
  (window.location.search && window.location.search.includes('code=')) ||
  (window.location.hash && (window.location.hash.includes('code=') || window.location.hash.includes('access_token=') || window.location.hash.includes('refresh_token='))) ||
  sessionStorage.getItem('tt_oauth_pending') === '1'
);

if(_isOAuthIncoming){
  localStorage.removeItem('tt_logged_out');
}

const SUPABASE_URL="https://hjogdvqwwbgzgwtdlrak.supabase.co";
const SUPABASE_ANON_KEY="sb_publishable_gURnxsEPWoxUqqAqnEtJ_g_EmUlUgUZ";
let WHATSAPP="919999999999";
let UPI_ID="yourname@upi", UPI_NAME="Thaarai Tex";
let sb=null;
try { sb=supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY); } catch(e){ console.error(e); }

/* ===== ICONS ===== */
const ic=(p,c='w-5 h-5 text-slate-800')=>`<svg viewBox="0 0 24 24" class="${c}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICONS={
  truck:ic('<rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>','w-5 h-5 text-slate-800'),
  cash:ic('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>','w-5 h-5 text-slate-800'),
  handloom:ic('<path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/>','w-5 h-5 text-slate-800'),
  upi:ic('<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>','w-5 h-5 text-slate-800'),
  tag:ic('<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>','w-5 h-5 text-slate-800'),
  filter:ic('<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>','w-4 h-4 text-slate-800'),
  phone:ic('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>','w-3.5 h-3.5 inline mr-1 text-gray-400'),
  mail:ic('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>','w-3.5 h-3.5 inline mr-1 text-gray-400'),
  mapPin:ic('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>','w-3.5 h-3.5 inline mr-1 text-gray-400'),
  whatsapp:ic('<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>','w-4 h-4 inline mr-1.5 text-emerald-600'),
  edit:ic('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>','w-3 h-3 inline mr-1 text-gray-600'),
  logout:ic('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>','w-3.5 h-3.5 inline mr-1 text-rose-500'),
  back:ic('<path d="M15 19l-7-7 7-7"/>','w-5 h-5'),
  chev:ic('<path d="M9 5l7 7-7 7"/>','w-4 h-4 text-gray-400'),
  star:ic('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>','w-3.5 h-3.5 text-amber-500 inline fill-amber-500'),
  starEmpty:ic('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>','w-3.5 h-3.5 text-amber-300 inline')
};

/* ===== HELPERS ===== */
const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const img=p=>esc(p.images?.[0]||'https://placehold.co/600x750?text=Thaarai+Tex');
const store={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let coupon='', wish=new Set();
let buyNowItem = null;

/* ===== PRODUCT ID GENERATOR (FIXED SYSTEM REFERENCE) ===== */
function getProductId(pOrId){
  if(!pOrId) return 'TT-1001';
  if(typeof pOrId === 'object'){
    if(pOrId.product_id && String(pOrId.product_id).trim()) return String(pOrId.product_id).trim().toUpperCase();
    if(pOrId.sku && String(pOrId.sku).trim()) return String(pOrId.sku).trim().toUpperCase();
    if(pOrId.code && String(pOrId.code).trim()) return String(pOrId.code).trim().toUpperCase();
    pOrId = pOrId.id;
  }
  const s = String(pOrId || '').trim();
  if(!s) return 'TT-1001';
  if(/^TT-[A-Z0-9]+$/i.test(s)) return s.toUpperCase();
  if(/^\d+$/.test(s)) return 'TT-' + String(1000 + Number(s));
  const clean = s.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  return 'TT-' + (clean.slice(0, 6) || 'ITEM');
}

const off=p=>p.mrp>p.price?Math.round((p.mrp-p.price)/p.mrp*100):0;
function toast(m, isError=false){
  const el=$('#toast');
  const msgEl=$('#toast-msg');
  const iconEl=$('#toast-icon');
  if(!el || !msgEl) return;

  const cleanMsg = String(m||'').replace(/[\u2705\u2713\u2714\uFE0F]/g, '').trim();
  const isErr = isError || /error|failed|cannot|could not|not found/i.test(cleanMsg);
  const isWarn = !isErr && /minimum|available in stock|max stock|not valid|please |enter |valid |required|login to|after your order is delivered/i.test(cleanMsg);

  const hideToast = () => {
    clearTimeout(el._t);
    el._hiding = true;
    el.style.transition = 'transform 240ms cubic-bezier(0.36, 0, 0.66, -0.56)';
    el.style.transform = 'translate3d(0, calc(100% + 96px), 0) scale(0.92)';
    el._ht = setTimeout(() => {
      el.style.visibility = 'hidden';
      el._hiding = false;
      el._activeMsg = '';
    }, 260);
  };

  if(el.style.visibility === 'visible' && !el._hiding && el._activeMsg === cleanMsg){
    clearTimeout(el._t);
    el._t = setTimeout(hideToast, 2600);
    return;
  }

  el._hiding = false;
  el._activeMsg = cleanMsg;
  msgEl.textContent = cleanMsg;

  if(iconEl){
    if(isErr){
      iconEl.className = 'w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 border border-rose-500/30';
      iconEl.innerHTML = '<span class="text-xs font-black">✕</span>';
    } else if(isWarn){
      iconEl.className = '';
      iconEl.innerHTML = `
        <svg class="toast-warn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
          <circle class="toast-warn-circle" cx="26" cy="26" r="25" fill="none"/>
          <path class="toast-warn-bar" fill="none" d="M26 14v15"/>
          <path class="toast-warn-dot" fill="none" d="M26 36.5h.01"/>
        </svg>
      `;
    } else {
      iconEl.className = '';
      iconEl.innerHTML = `
        <svg class="toast-checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
          <circle class="toast-checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
          <path class="toast-checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
        </svg>
      `;
    }
  }

  clearTimeout(el._t);
  clearTimeout(el._ht);
  const closeBtn = $('#toast-close');
  if(closeBtn) closeBtn.onclick = hideToast;

  el.style.transition = 'none';
  el.style.visibility = 'visible';
  el.style.opacity = '1';
  el.style.transform = 'translate3d(0, calc(100% + 96px), 0) scale(0.92)';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      el.style.transition = 'transform 340ms cubic-bezier(0.34, 1.56, 0.64, 1)';
      el.style.transform = 'translate3d(0, 0, 0) scale(1)';
    });
  });

  el._t = setTimeout(hideToast, 2600);
}

/* Chrome-Style Neon Loading Line Control (0% -> 100% smooth fill) */
let _neonBarTimer = null;
let _neonHideTimer = null;
let _neonBarPct = 0;

function showNeonLoader(){
  const el = $('#neon-loader');
  const bar = $('#neon-loader-bar');
  if(!el) return;
  if(_neonBarTimer) clearInterval(_neonBarTimer);
  if(_neonHideTimer) clearTimeout(_neonHideTimer);

  if(bar){
    bar.style.transition = 'none';
    bar.style.width = '0%';
    void bar.offsetWidth;
    bar.style.transition = 'width 240ms cubic-bezier(0.22, 1, 0.36, 1)';
    _neonBarPct = 18;
    bar.style.width = _neonBarPct + '%';
    _neonBarTimer = setInterval(() => {
      if(_neonBarPct < 90){
        _neonBarPct += Math.max(3, Math.round((92 - _neonBarPct) * 0.25));
        if(_neonBarPct > 92) _neonBarPct = 92;
        bar.style.width = _neonBarPct + '%';
      }
    }, 120);
  }

  el.style.visibility = 'visible';
  el.classList.remove('opacity-0');
  el.classList.add('opacity-100');
}

function hideNeonLoader(){
  const el = $('#neon-loader');
  const bar = $('#neon-loader-bar');
  if(!el) return;
  if(_neonBarTimer) clearInterval(_neonBarTimer);
  if(_neonHideTimer) clearTimeout(_neonHideTimer);

  if(bar){
    bar.style.transition = 'width 180ms ease-out';
    bar.style.width = '100%';
  }

  _neonHideTimer = setTimeout(() => {
    el.classList.remove('opacity-100');
    el.classList.add('opacity-0');
    setTimeout(() => {
      if(el.classList.contains('opacity-0')){
        el.style.visibility = 'hidden';
        if(bar){
          bar.style.transition = 'none';
          bar.style.width = '0%';
        }
      }
    }, 220);
  }, 180);
}

/* Custom In-App Modal Dialog for Confirmations & Alerts */
function showModalDialog({ title = 'Confirm Action', message = '', confirmText = 'Confirm', cancelText = 'Cancel', danger = false } = {}){
  return new Promise(resolve => {
    let modal = $('#app-confirm-modal');
    if(!modal){
      modal = document.createElement('div');
      modal.id = 'app-confirm-modal';
      modal.className = 'fixed inset-0 z-[10000] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-200';
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div class="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-gray-100 space-y-4 animate-scaleUp text-center">
        <div class="w-12 h-12 mx-auto rounded-full ${danger ? 'bg-rose-50 text-rose-600 border border-rose-100' : 'bg-slate-100 text-slate-800'} flex items-center justify-center shadow-soft">
          ${danger ? `
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          ` : `
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          `}
        </div>
        <div>
          <h3 class="font-extrabold text-base text-gray-900">${esc(title)}</h3>
          <p class="text-xs text-gray-500 mt-1.5 leading-relaxed">${esc(message)}</p>
        </div>
        <div class="grid grid-cols-2 gap-2.5 pt-2">
          ${cancelText ? `
            <button id="modal-dlg-cancel" type="button" class="w-full rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 py-3 text-xs font-bold text-gray-700 transition active:scale-95">
              ${esc(cancelText)}
            </button>
          ` : ''}
          <button id="modal-dlg-confirm" type="button" class="w-full rounded-2xl ${danger ? 'bg-rose-600 hover:bg-rose-700 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white'} py-3 text-xs font-bold shadow-soft transition active:scale-95 ${!cancelText ? 'col-span-2' : ''}">
            ${esc(confirmText)}
          </button>
        </div>
      </div>
    `;
    modal.classList.remove('hidden');

    const cleanUp = (result) => {
      modal.classList.add('hidden');
      resolve(result);
    };

    const confirmBtn = $('#modal-dlg-confirm');
    const cancelBtn = $('#modal-dlg-cancel');
    if(confirmBtn) confirmBtn.onclick = () => cleanUp(true);
    if(cancelBtn) cancelBtn.onclick = () => cleanUp(false);
  });
}

/* ===== CUSTOMER IDENTITY & PERSISTENT SYNC ===== */
let OC={list:[]};
let ofilter='all', addrEdit=null;
const IS_PREVIEW_IFRAME = (window.self !== window.top) || location.search.includes('adminPreview=1');
const profile=()=>{
  const p = store.get('profile');
  if(!p) return null;
  const cleanPhone = String(p.phone || '').replace(/\D/g, '');
  const isNumericName = /^\d+$/.test(String(p.name || '').trim());
  if(cleanPhone === '9876543210' || cleanPhone === '9999999999' || isNumericName || !cleanPhone || !p.name){
    localStorage.removeItem('profile');
    try { if(sb && !IS_PREVIEW_IFRAME) sb.auth.signOut().then(); } catch(e){}
    return null;
  }
  return p;
};

let cart = [];
async function loadCartCloud(){
  try{
    const p = profile();
    if(!p) { cart = store.get('cart')||[]; saveCartBadge(); return; }
    if(sb){
      const {data} = await sb.rpc('get_user_cart', {p_phone: p.phone});
      cart = Array.isArray(data) ? data : (store.get('cart')||[]);
    } else {
      cart = store.get('cart')||[];
    }
  }catch{ cart = store.get('cart')||[]; }
  saveCartBadge();
}
async function saveCartCloud(){
  const p = profile();
  store.set('cart', cart);
  saveCartBadge();
  if(p && sb) {
    try{ await sb.rpc('save_user_cart', {p_phone: p.phone, p_items: cart}); }catch{}
  }
}
function saveCart(){ saveCartCloud(); }
function saveCartBadge(){
  const n = cart.reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll('.cc').forEach(e=>{e.textContent=n;e.classList.toggle('hidden',!n)});
}

async function getAddrs(){
  try{
    const p = profile();
    if(!p) return store.get('addrs:none')||[];
    if(sb){
      const {data} = await sb.rpc('get_user_addresses', {p_phone: p.phone});
      if(data && data.length) return data;
    }
    return store.get('addrs:'+p.phone)||[];
  }catch{ return store.get('addrs:none')||[]; }
}
async function setAddrs(L){
  const p = profile();
  if(p) {
    store.set('addrs:'+p.phone, L);
    if(sb){
      try{
        await sb.rpc('save_user_addresses', {p_phone: p.phone, p_addresses: L});
        if(L && L.length){
          const cleanPhone = String(p.phone).replace(/\D/g, '').slice(-10);
          sb.from('customers').update({ address: L[0], last_active: new Date().toISOString() }).eq('phone', cleanPhone || p.phone).then();
        }
      }catch{}
    }
  } else {
    store.set('addrs:none', L);
  }
}

const heart=a=>`<svg width="17" height="17" viewBox="0 0 24 24" fill="${a?'#e11d48':'none'}" stroke="${a?'#e11d48':'currentColor'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>`;
const stars=n=>{
  const filled = Math.round(n);
  let html = '';
  for(let i=0; i<5; i++){
    html += (i < filled) ? ICONS.star : ICONS.starEmpty;
  }
  return `<span class="inline-flex items-center gap-0.5">${html}</span>`;
};

function addrFieldsHtml(a = {}, phoneFallback = ''){
  const svg = d => `<svg class="w-[18px] h-[18px] text-slate-800 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const box = (id, label, icon, body, topAlign = false) => `
    <label for="${id}" class="flex ${topAlign ? 'items-start pt-3 pb-2.5' : 'items-center py-2.5'} gap-3.5 rounded-2xl border border-slate-200 bg-white px-4 focus-within:border-slate-900 focus-within:ring-1 focus-within:ring-slate-900 transition cursor-text">
      <span class="${topAlign ? 'mt-0.5' : ''}">${icon}</span>
      <div class="flex-1 min-w-0">
        <span class="block text-[11px] font-medium text-slate-500 leading-tight">${label}</span>
        ${body}
      </div>
    </label>`;
  const inpCls = 'w-full bg-transparent text-[13px] sm:text-sm font-bold text-slate-900 placeholder-slate-400 outline-none mt-0.5 leading-snug';
  return `<div class="space-y-3">
    ${box('a-name', 'Full Name', svg('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
      `<input id="a-name" type="text" required autocomplete="name" placeholder="Enter full name" value="${esc(a.name||'')}" class="${inpCls}">`)}
    ${box('a-phone', 'Mobile Number (10 digits)', svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>'),
      `<input id="a-phone" type="tel" inputmode="numeric" required pattern="[6-9][0-9]{9}" maxlength="10" placeholder="10-digit mobile number" value="${esc(a.phone||phoneFallback||'')}" class="${inpCls}">`)}
    ${box('a-pin', 'Pincode', svg('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
      `<input id="a-pin" type="tel" inputmode="numeric" required pattern="[1-9][0-9]{5}" maxlength="6" placeholder="6-digit pincode" value="${esc(a.pincode||'')}" class="${inpCls}">`)}
    <div class="grid grid-cols-2 gap-2.5 sm:gap-3">
      ${box('a-city', 'City / District', svg('<path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/><path d="M9 18v.01"/>'),
        `<input id="a-city" type="text" required placeholder="City / District" value="${esc(a.city||'')}" class="${inpCls}">`)}
      ${box('a-state', 'State', svg('<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
        `<input id="a-state" type="text" required placeholder="State" value="${esc(a.state||'Tamil Nadu')}" class="${inpCls}">`)}
    </div>
    ${box('a-line', 'Door No, Building Name, Street & Area', svg('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'),
      `<textarea id="a-line" required rows="2" placeholder="Door no, building, street & area..." class="${inpCls} resize-none">${esc(a.line||'')}</textarea>`, true)}
  </div>`;
}

function makeInvoiceWave(w, h, isBottom){
  const c = document.createElement('canvas');
  c.width = w * 2;
  c.height = h * 2;
  const ctx = c.getContext('2d');
  ctx.scale(2, 2);
  ctx.fillStyle = '#103742';
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 2.5;
  if(!isBottom){
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(560, 0);
    ctx.bezierCurveTo(445, 85, 335, 148, 0, 145);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(582, 0);
    ctx.bezierCurveTo(462, 92, 345, 156, 0, 153);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(235, 150);
    ctx.bezierCurveTo(360, 65, 480, 15, 794, 25);
    ctx.lineTo(794, 150);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(212, 150);
    ctx.bezierCurveTo(342, 58, 468, 6, 794, 16);
    ctx.stroke();
  }
  return c.toDataURL('image/png');
}

function buildInvoiceHtml(inv){
  const bName = (inv.brandName || SET?.brand?.name || 'THAARAI TEX').toUpperCase();
  const bTag = (inv.brandTag || SET?.brand?.tagline || 'PREMIUM SAREES').toUpperCase();
  const topWaveUrl = makeInvoiceWave(794, 170, false);
  const botWaveUrl = makeInvoiceWave(794, 150, true);
  const items = inv.items || [];
  const subTotal = items.reduce((s, i) => s + Number(i.price || 0) * Number(i.quantity || 1), 0);
  const disc = Number(inv.discount || 0);
  const grandTotal = Number(inv.total ?? Math.max(0, subTotal - disc));
  const rowCount = Math.max(items.length, 4);
  let rowsHtml = '';
  for(let idx = 0; idx < rowCount; idx++){
    const it = items[idx];
    const sl = String(idx + 1).padStart(2, '0');
    if(it){
      const qty = Number(it.quantity || 1);
      const unit = Number(it.price || 0);
      rowsHtml += `<tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#334155;font-weight:600;width:54px;">${sl}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-weight:600;">${esc(it.name || 'Saree')}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#334155;text-align:right;white-space:nowrap;">${inr(unit)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#334155;text-align:center;width:64px;">${String(qty).padStart(2,'0')}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-weight:700;text-align:right;white-space:nowrap;">${inr(unit * qty)}</td>
      </tr>`;
    } else {
      rowsHtml += `<tr>
        <td style="padding:10px 14px;border-bottom:1px solid #f1f5f9;color:#cbd5e1;">${sl}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #f1f5f9;">&nbsp;</td>
        <td style="padding:10px 14px;border-bottom:1px solid #f1f5f9;">&nbsp;</td>
        <td style="padding:10px 14px;border-bottom:1px solid #f1f5f9;">&nbsp;</td>
        <td style="padding:10px 14px;border-bottom:1px solid #f1f5f9;">&nbsp;</td>
      </tr>`;
    }
  }
  return `
  <div style="width:794px;height:1122px;background:#ffffff;font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;color:#0f172a;position:relative;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;box-sizing:border-box;">
    <!-- Top Wave Header -->
    <div style="position:relative;width:794px;height:170px;flex-shrink:0;">
      <img src="${topWaveUrl}" alt="" style="width:794px;height:170px;display:block;"/>
      <div style="position:absolute;top:46px;left:48px;color:#ffffff;font-size:34px;font-weight:900;letter-spacing:0.06em;">INVOICE</div>
      <div style="position:absolute;top:44px;right:48px;text-align:right;">
        <div style="font-size:18px;font-weight:900;letter-spacing:0.06em;color:#0f172a;line-height:1.15;">${esc(bName)}</div>
        <div style="font-size:10px;font-weight:700;letter-spacing:0.22em;color:#64748b;margin-top:4px;">${esc(bTag)}</div>
      </div>
    </div>

    <!-- Body Content -->
    <div style="padding:14px 48px 16px 48px;flex:1;">
      <!-- Invoice To & Meta -->
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:24px;margin-bottom:24px;">
        <div style="max-width:58%;">
          <div style="font-size:12px;color:#64748b;font-weight:600;margin-bottom:4px;">Invoice To:</div>
          <div style="font-size:18px;font-weight:800;color:#0f172a;margin-bottom:8px;">${esc(inv.customerName || 'Customer')}</div>
          ${inv.phone ? `<div style="font-size:12px;color:#334155;line-height:1.6;"><span style="display:inline-block;width:22px;font-weight:700;color:#64748b;">P :</span>+91 ${esc(inv.phone)}</div>` : ''}
          ${inv.email ? `<div style="font-size:12px;color:#334155;line-height:1.6;"><span style="display:inline-block;width:22px;font-weight:700;color:#64748b;">E :</span>${esc(inv.email)}</div>` : ''}
          ${inv.address ? `<div style="font-size:12px;color:#334155;line-height:1.55;margin-top:2px;white-space:pre-line;"><span style="display:inline-block;width:22px;font-weight:700;color:#64748b;">A :</span>${esc(inv.address)}</div>` : ''}
        </div>
        <div style="text-align:left;min-width:210px;font-size:12px;color:#334155;line-height:1.9;">
          <div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#64748b;font-weight:600;">Invoice No :</span><b style="color:#0f172a;">#TT-${esc(inv.shortNo || '')}</b></div>
          <div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#64748b;font-weight:600;">Date :</span><b style="color:#0f172a;">${esc(inv.orderDate || '')}</b></div>
          ${inv.deliveryDate ? `<div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#64748b;font-weight:600;">Delivery :</span><b style="color:#0f172a;">${esc(inv.deliveryDate)}</b></div>` : ''}
        </div>
      </div>

      <!-- Items Table -->
      <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:24px;border:1px solid #e2e8f0;">
        <thead>
          <tr style="background:#103742;color:#ffffff;">
            <th style="padding:11px 14px;text-align:left;font-weight:700;">SL</th>
            <th style="padding:11px 14px;text-align:left;font-weight:700;">Item Description</th>
            <th style="padding:11px 14px;text-align:right;font-weight:700;">Price</th>
            <th style="padding:11px 14px;text-align:center;font-weight:700;">Qty.</th>
            <th style="padding:11px 14px;text-align:right;font-weight:700;">Total</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>

      <!-- Payment Info & Totals -->
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:28px;margin-bottom:20px;">
        <div style="max-width:52%;font-size:12px;color:#475569;line-height:1.7;">
          <div style="font-weight:800;color:#0f172a;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;">PAYMENT INFO</div>
          <div><span style="color:#64748b;">Method :</span> <b style="color:#0f172a;">${esc(inv.paymentMethod || 'Cash on Delivery')}</b></div>
          <div><span style="color:#64748b;">Order ID :</span> <b style="color:#0f172a;">#TT-${esc(inv.shortNo || '')}</b></div>
          <div><span style="color:#64748b;">Status :</span> <b style="color:#0f172a;">${esc(inv.statusLabel || 'Placed')}</b></div>
          <div style="margin-top:16px;">
            <div style="font-weight:800;color:#0f172a;margin-bottom:4px;">Terms &amp; Conditions:</div>
            <div style="font-size:11px;color:#64748b;line-height:1.55;">All handloom sarees are quality-checked prior to dispatch. For any assistance or order queries, please reach out on WhatsApp.</div>
          </div>
          <div style="margin-top:22px;">
            <div style="font-family:Georgia,serif;font-style:italic;font-size:17px;color:#103742;margin-bottom:4px;">${esc(bName)}</div>
            <div style="width:130px;border-top:1.5px solid #0f172a;padding-top:4px;font-weight:800;font-size:12px;color:#0f172a;">Signature</div>
          </div>
        </div>

        <div style="min-width:230px;font-size:12px;">
          <div style="display:flex;justify-content:space-between;padding:5px 12px;color:#475569;"><span>Sub Total :</span><b style="color:#0f172a;">${inr(subTotal)}</b></div>
          <div style="display:flex;justify-content:space-between;padding:5px 12px;color:#047857;"><span>Discount :</span><b>−${inr(disc)}</b></div>
          <div style="display:flex;justify-content:space-between;padding:5px 12px;color:#475569;margin-bottom:10px;"><span>Delivery :</span><b style="color:#047857;">FREE</b></div>
          <div style="background:#103742;color:#ffffff;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:15px;">
            <span>Total :</span>
            <span>${inr(grandTotal)}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Wave Footer -->
    <div style="position:relative;width:794px;height:150px;flex-shrink:0;">
      <img src="${botWaveUrl}" alt="" style="width:794px;height:150px;display:block;"/>
      <div style="position:absolute;bottom:26px;right:48px;text-align:right;color:#ffffff;font-size:12px;line-height:1.7;">
        <div style="font-weight:700;font-size:13px;margin-bottom:4px;">Get in Touch</div>
        <div>${esc(inv.supportPhone || WHATSAPP || '')}</div>
        <div style="opacity:0.9;">thaaraitex.in</div>
      </div>
    </div>
  </div>`;
}

async function downloadInvoicePdf(inv){
  if(typeof html2pdf === 'undefined'){
    toast('PDF generator loading, please try again');
    return;
  }
  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:absolute;left:0;top:0;width:794px;height:1122px;background:#fff;z-index:-9999;pointer-events:none;overflow:hidden;';
  wrap.innerHTML = buildInvoiceHtml(inv);
  document.body.appendChild(wrap);
  try {
    const filename = `Thaarai-Tex-Invoice-${inv.shortNo || 'ORDER'}.pdf`;
    await html2pdf().set({
      margin: 0,
      filename,
      image: { type: 'jpeg', quality: 0.96 },
      html2canvas: { scale: 2, useCORS: true, logging: false, scrollX: 0, scrollY: 0, windowWidth: 794, windowHeight: 1122 },
      jsPDF: { unit: 'px', format: [794, 1122], orientation: 'portrait', hotfixes: ['px_scaling'] }
    }).from(wrap.firstElementChild).save();
    toast('Invoice downloaded ✓');
  } finally {
    wrap.remove();
  }
}

