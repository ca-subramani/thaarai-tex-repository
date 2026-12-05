/* ===== CART PAGE ===== */
async function cartView(){
  const L=await cartLines(); cart=L.map(l=>({id:l.id,qty:Math.min(l.qty,l.p.stock||1)}));saveCart();
  if(!L.length){app.innerHTML='<div class="text-center py-20 bg-white rounded-3xl p-8 max-w-lg mx-auto shadow-soft border"><p class="mb-4 text-xs sm:text-sm text-gray-500">உங்கள் பை காலியாக உள்ளது.</p><a href="#/shop" class="'+btn+' inline-block">Continue Shopping</a></div>';return}
  const sub=L.reduce((s,l)=>s+l.p.price*l.qty,0), d=await couponDiscount(sub);
  if(coupon&&!d)toast('Coupon not valid for this cart');
  app.innerHTML=`<div class="max-w-6xl mx-auto"><h1 class="text-xl sm:text-2xl font-extrabold mb-5 text-gray-900">Bag <span class="text-gray-400 text-sm sm:text-base font-semibold">(${L.reduce((n,l)=>n+l.qty,0)})</span></h1>
  <div class="grid grid-cols-1 md:grid-cols-[1fr_360px] lg:grid-cols-[1fr_400px] gap-6 lg:gap-8 items-start"><div class="space-y-3.5">${L.map(l=>`
   <div class="flex gap-3.5 sm:gap-5 items-stretch bg-white p-4 sm:p-5 rounded-3xl border border-gray-100 shadow-soft"><a href="#/p/${l.p.id}" class="shrink-0"><img src="${img(l.p)}" alt="" class="w-20 h-24 sm:w-24 sm:h-28 object-cover rounded-2xl bg-gray-50 border"></a>
    <div class="flex-1 min-w-0 flex flex-col justify-between"><div><a href="#/p/${l.p.id}" class="font-bold text-xs sm:text-sm text-gray-900 line-clamp-2 block hover:underline">${esc(l.p.name)}</a>
     <p class="text-xs sm:text-sm text-gray-500 mt-1">${inr(l.p.price)}</p></div>
     <div class="flex items-center gap-3 mt-3"><button data-q="${l.id}" data-d="-1" ${l.qty<=1?'disabled':''} aria-label="Less" class="w-7 h-7 sm:w-8 sm:h-8 rounded-full border grid place-items-center text-sm bg-gray-50 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-gray-50 transition">−</button><b class="w-5 text-center text-xs sm:text-sm">${l.qty}</b><button data-q="${l.id}" data-d="1" aria-label="More" class="w-7 h-7 sm:w-8 sm:h-8 rounded-full border grid place-items-center text-sm bg-gray-50 hover:bg-gray-100 transition">+</button></div></div>
    <div class="flex flex-col items-end justify-between shrink-0"><b class="text-sm sm:text-base text-gray-900">${inr(l.p.price*l.qty)}</b><button data-rm="${l.id}" aria-label="Remove item" class="w-8 h-8 rounded-full flex items-center justify-center text-rose-500 hover:text-rose-600 hover:bg-rose-50 transition"><svg class="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg></button></div></div>`).join('')}</div>
   <aside class="bg-white rounded-3xl p-5 sm:p-6 text-xs sm:text-sm space-y-3.5 border border-gray-100 shadow-soft md:sticky md:top-24">
    <h2 class="hidden md:block font-extrabold text-sm text-gray-900 pb-1 border-b border-gray-100">Order Summary</h2>
    <div class="flex gap-2"><input id="cp" value="${esc(coupon)}" placeholder="Coupon code" class="border border-gray-200 bg-gray-50 rounded-2xl p-2.5 flex-1 uppercase text-xs"><button id="cpb" class="bg-gray-100 hover:bg-gray-200 px-4 rounded-2xl font-bold text-xs transition">Apply</button></div>
    <div class="flex justify-between text-gray-500"><span>Subtotal</span><span>${inr(sub)}</span></div>
    <div class="flex justify-between text-emerald-700 font-bold"><span>Discount</span><span>−${inr(d)}</span></div>
    <div class="flex justify-between text-gray-500"><span>Delivery</span><span class="text-emerald-700 font-bold">FREE</span></div>
    <div class="flex justify-between font-extrabold text-sm sm:text-base border-t pt-3 text-gray-900"><span>Total</span><span>${inr(sub-d)}</span></div>
    <a href="#/checkout" class="${btn} block text-center !py-3.5">Checkout</a></aside></div></div>`;
  app.onclick=async e=>{const t=e.target;
    if(t.dataset.q){const i=cart.find(x=>x.id===t.dataset.q);if(!i)return;const line=L.find(x=>x.id===t.dataset.q);const max=(line&&line.p&&line.p.stock)||10;const next=i.qty+Number(t.dataset.d);if(next<1)return;if(next>max)return toast(`Only ${max} available in stock`);i.qty=next;saveCart();cartView()}
    const rmBtn=t.closest('[data-rm]');
    if(rmBtn){
      const ok=await showModalDialog({title:'Remove Item?',message:'Are you sure you want to remove this item from your bag?',confirmText:'Remove',cancelText:'Cancel',danger:true});
      if(!ok)return;
      cart=cart.filter(x=>x.id!==rmBtn.dataset.rm);saveCart();toast('Removed from bag');cartView()
    }};
  $('#cpb').onclick=()=>{coupon=$('#cp').value.trim().toUpperCase();cartView()};
}

/* ===== CHECKOUT ===== */
async function checkout(){
  const [path, qs] = (location.hash || '').slice(1).split('?');
  const params = new URLSearchParams(qs || '');
  const isBuyNow = params.get('mode') === 'buy_now';
  const buyNowId = params.get('id');

  let L = [];
  if(isBuyNow){
    if(buyNowItem && (!buyNowId || String(buyNowItem.id) === String(buyNowId))){
      L = [{ id: buyNowItem.id, qty: buyNowItem.qty || 1, p: buyNowItem.p }];
    } else if(buyNowId && sb){
      const { data: prod } = await sb.from('products').select('*').eq('id', buyNowId).maybeSingle();
      if(prod){
        buyNowItem = { id: prod.id, qty: 1, p: prod };
        L = [{ id: prod.id, qty: 1, p: prod }];
      }
    }
    if(!L.length || !L[0].p){
      toast('Product not found for checkout');
      location.hash = '#/shop';
      return;
    }
  } else {
    L = await cartLines();
    if(!L.length){
      location.hash = '#/cart';
      return;
    }
  }

  let sub = L.reduce((s,l) => s + l.p.price * l.qty, 0);
  let d = await couponDiscount(sub);
  let method = 'COD';
  let paymentScreenshot = null;
  let isUploadingScreenshot = false;
  let uploadStageLabel = 'Compressing…';
  let uploadProgressPct = 0;
  let uploadSizeLabel = '';
  let utrNumber = '';
  let currentStep = 1; // 1: Products, 2: Address, 3: Payment, 4: Confirmation Check
  let tempChosenId = '';

  const pf = profile(), AL = await getAddrs(), def = AL.find(a => a.def) || AL[0] || {};
  let saved = { ...(pf ? { name: pf.name, phone: pf.phone } : {}), ...def };

  let addr = {
    name: saved.name || '',
    phone: saved.phone || '',
    pincode: saved.pincode || '',
    city: saved.city || '',
    state: saved.state || 'Tamil Nadu',
    line: saved.line || ''
  };

  let showingSavedAddressPage = false;

  const recalculateTotals = async () => {
    sub = L.reduce((s,l) => s + l.p.price * l.qty, 0);
    d = await couponDiscount(sub);
  };

  function renderStepperHeader(activeStep){
    const steps = [
      { num: 1, label: 'Products' },
      { num: 2, label: 'Address' },
      { num: 3, label: 'Details' },
      { num: 4, label: 'Payment' }
    ];
    const segColor = idx => activeStep > idx + 1 ? 'bg-emerald-600' : (activeStep === idx + 1 ? 'bg-slate-900' : 'bg-slate-200');
    const tickSvg = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>';
    return `
      <div class="w-full max-w-2xl mx-auto mb-6 px-2 sm:px-6">
        <div class="relative">
          <div class="absolute top-4 left-[12.5%] w-[25%] h-[2px] -translate-y-1/2 ${segColor(1)}"></div>
          <div class="absolute top-4 left-[37.5%] w-[25%] h-[2px] -translate-y-1/2 ${segColor(2)}"></div>
          <div class="absolute top-4 left-[62.5%] w-[25%] h-[2px] -translate-y-1/2 ${segColor(3)}"></div>
          <div class="grid grid-cols-4">
            ${steps.map(st => {
              const isCompleted = activeStep > st.num;
              const isCurrent = activeStep === st.num;
              return `
                <div class="relative z-10 flex flex-col items-center">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs transition-all ${
                    isCurrent ? 'bg-slate-900 text-white shadow-sm' :
                    (isCompleted ? 'bg-emerald-600 text-white' : 'bg-white border-2 border-slate-300 text-slate-400')
                  }">
                    ${isCompleted ? tickSvg : st.num}
                  </div>
                  <span class="text-[11px] sm:text-xs font-bold mt-1.5 ${isCurrent ? 'text-slate-900 font-extrabold' : 'text-slate-500'}">
                    ${st.label}
                  </span>
                  ${isCurrent ? '<span class="w-14 sm:w-16 h-[2.5px] rounded-full bg-slate-900 mt-1.5"></span>' : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Checkout state controller for popstate & back gesture handling
  window._checkoutState = {
    getStep: () => currentStep,
    setStep: s => { currentStep = s; renderStepView(); },
    getSubView: () => showingSavedAddressPage,
    setSubView: v => { showingSavedAddressPage = v; renderStepView(); },
    goBack: () => {
      if(showingSavedAddressPage === 'new'){
        showingSavedAddressPage = 'list';
        renderStepView();
        return true;
      }
      if(showingSavedAddressPage === 'list'){
        showingSavedAddressPage = false;
        renderStepView();
        return true;
      }
      if(currentStep > 1){
        currentStep = currentStep - 1;
        renderStepView();
        return true;
      }
      return false; // at step 1, allow exiting checkout
    }
  };

  function pushCheckoutState(step, sub){
    try {
      history.pushState({ inCheckout: true, step, sub }, '', location.href);
    } catch(e){}
  }

  let _checkoutLoaderTimer = null;
  function renderStepView(showLoader = true){
    if(showLoader){
      showNeonLoader();
      clearTimeout(_checkoutLoaderTimer);
      _checkoutLoaderTimer = setTimeout(() => hideNeonLoader(), 220);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ==========================================
    // STEP 1: PRODUCT DETAILS
    // ==========================================
    if(currentStep === 1){
      app.innerHTML = `
        <div class="max-w-2xl mx-auto space-y-5 animate-fadeIn">
          ${renderStepperHeader(1)}
          <div class="bg-white border border-gray-100 rounded-3xl p-5 sm:p-7 shadow-soft space-y-4">
            <div class="flex items-center justify-between border-b pb-3">
              <div>
                <h2 class="font-extrabold text-base text-slate-900">Step 1: Product Details</h2>
                <p class="text-xs text-gray-500 mt-0.5">Review items in your order and quantities</p>
              </div>
              <span class="text-[11px] font-black bg-slate-100 text-slate-800 px-3 py-1 rounded-full">${L.length} ${L.length === 1 ? 'Item' : 'Items'}</span>
            </div>

            <div class="space-y-3 pt-1">
              ${L.map(l => `
                <div class="flex items-start sm:items-center gap-3.5 bg-slate-50/80 p-3.5 sm:p-4 rounded-2xl border border-gray-100">
                  <img src="${img(l.p)}" alt="" class="w-16 h-20 object-cover rounded-xl bg-white border border-gray-200 shrink-0 shadow-sm">
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <h3 class="font-extrabold text-xs sm:text-sm text-slate-900 truncate">${esc(l.p.name)}</h3>
                    </div>
                    <div class="flex items-center gap-2 mt-1 text-xs text-gray-500 font-medium">
                      <span>${inr(l.p.price)} each</span>
                      ${l.p.fabric ? `<span>·</span><span class="capitalize">${esc(l.p.fabric)}</span>` : ''}
                      ${l.p.color ? `<span>·</span><span class="capitalize">${esc(l.p.color)}</span>` : ''}
                    </div>

                    <!-- Quantity Modifiers -->
                    <div class="flex items-center justify-between mt-3 pt-2.5 border-t border-gray-200/60">
                      <div class="flex items-center gap-2">
                        <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Quantity:</span>
                        <div class="inline-flex items-center rounded-full border border-gray-200 bg-white shadow-sm p-0.5">
                          <button type="button" data-cq="${esc(l.id)}" data-d="-1" aria-label="Decrease quantity" class="w-6 h-6 rounded-full bg-gray-50 text-gray-700 hover:bg-slate-900 hover:text-white font-bold text-xs flex items-center justify-center transition active:scale-95">−</button>
                          <b class="w-7 text-center text-xs font-black text-slate-900">${l.qty}</b>
                          <button type="button" data-cq="${esc(l.id)}" data-d="1" aria-label="Increase quantity" class="w-6 h-6 rounded-full bg-gray-50 text-gray-700 hover:bg-slate-900 hover:text-white font-bold text-xs flex items-center justify-center transition active:scale-95">+</button>
                        </div>
                      </div>
                      <b class="text-sm font-black text-slate-900">${inr(l.p.price * l.qty)}</b>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            <!-- Pricing Breakdown Card -->
            <div class="bg-slate-50 border border-gray-100 rounded-2xl p-4 text-xs space-y-2">
              <div class="flex justify-between text-gray-600"><span>Items Subtotal</span><span class="font-bold text-slate-900">${inr(sub)}</span></div>
              <div class="flex justify-between text-gray-600"><span>Delivery Charges</span><span class="text-emerald-700 font-bold">FREE</span></div>
              <div class="flex justify-between font-black text-base border-t border-gray-200 pt-2 text-slate-900">
                <span>Total Amount</span>
                <span class="text-slate-950">${inr(sub)}</span>
              </div>
            </div>

            <div class="pt-3">
              <button id="btn-to-step2" type="button" class="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-4 rounded-full text-sm shadow-soft transition flex items-center justify-center gap-2">
                <span>Proceed to Delivery Address</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>
            </div>
          </div>
        </div>
      `;

      // Step 1 Events
      $('#btn-to-step2').onclick = () => {
        currentStep = 2;
        pushCheckoutState(2, false);
        renderStepView();
      };

      return;
    }

    // ==========================================
    // STEP 2: ADDRESS DETAILS
    // ==========================================
    if(currentStep === 2){
      // SUB-VIEW A: DEDICATED SAVED ADDRESSES PAGE
      if(showingSavedAddressPage === 'list'){
        if(!tempChosenId) tempChosenId = String(addr.id || (AL.find(a => a.def)?.id || AL[0]?.id || ''));
        app.innerHTML = `
          <div class="max-w-2xl mx-auto space-y-5 animate-fadeIn">
            <div class="flex items-center justify-between px-1">
              <button type="button" id="btn-back-from-saved-list" class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white hover:bg-gray-100 text-slate-800 font-bold text-xs shadow-soft transition">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"/></svg>
                <span>Back</span>
              </button>
              <span class="text-xs font-bold text-slate-500">Select Delivery Address</span>
            </div>

            <div class="bg-white border border-gray-100 rounded-3xl p-5 sm:p-7 shadow-soft space-y-4">
              <div class="flex items-center justify-between border-b pb-3">
                <div>
                  <h2 class="font-extrabold text-base text-slate-900">Choose Saved Address</h2>
                  <p class="text-xs text-gray-500 mt-0.5">Click an address box and click Confirm</p>
                </div>
                <button type="button" id="btn-open-create-addr" class="text-xs font-bold text-slate-800 hover:text-slate-950 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full border border-gray-200 transition">
                  + Add New Address
                </button>
              </div>

        <!-- List of Saved Address Boxes -->
        <div class="space-y-3 pt-1">
          ${AL.map(a => {
            const isSel = (String(a.id) === String(tempChosenId));
            return `
              <div onclick="window._selectSavedAddr('${esc(a.id)}')" id="card-addr-${esc(a.id)}" class="saved-choice-card block relative border-2 rounded-2xl p-4 cursor-pointer transition select-none ${
                isSel ? 'border-slate-900 bg-gray-50 shadow-sm ring-1 ring-slate-900' : 'border-gray-200 bg-white hover:border-gray-300'
              }">
                <div class="flex items-start gap-3.5">
                  <div class="w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 ${
                    isSel ? 'border-slate-900 bg-slate-900' : 'border-gray-400 bg-white'
                  }">
                    ${isSel ? '<div class="w-2 h-2 rounded-full bg-white"></div>' : ''}
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="font-black text-sm text-slate-900">${esc(a.name)}</span>
                      ${a.def ? `<span class="text-[9px] font-black uppercase tracking-wider bg-slate-900 text-white px-2 py-0.5 rounded-full">Default</span>` : ''}
                      <span class="text-xs font-bold text-slate-600 ml-auto">📞 ${esc(a.phone)}</span>
                    </div>
                    <p class="text-xs text-slate-700 mt-1.5 leading-relaxed font-medium">${esc(a.line)}</p>
                    <p class="text-xs text-slate-900 font-bold mt-1">${esc(a.city)}, ${esc(a.state)} - <span class="font-mono">${esc(a.pincode)}</span></p>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="pt-4 border-t flex gap-3">
          <button type="button" onclick="window._closeSavedAddr()" class="flex-1 py-3.5 px-4 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-slate-800 font-bold text-xs transition">
            Cancel
          </button>
          <button type="button" onclick="window._confirmSavedAddr()" class="flex-[2] bg-slate-900 hover:bg-slate-800 text-white font-black py-3.5 px-4 rounded-full text-xs shadow-soft transition flex items-center justify-center gap-2 cursor-pointer active:scale-95">
            <span>Confirm Address</span>
            <svg class="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
          </button>
        </div>
      </div>
    </div>
  `;

  window._closeSavedAddr = () => {
    showingSavedAddressPage = false;
    renderStepView(false);
  };

  window._selectSavedAddr = (id) => {
    tempChosenId = String(id);
    renderStepView(false);
  };

  window._confirmSavedAddr = () => {
    const match = AL.find(a => String(a.id) === String(tempChosenId)) || AL[0];
    if(match){
      addr = {
        name: match.name || '',
        phone: match.phone || '',
        pincode: match.pincode || '',
        city: match.city || '',
        state: match.state || 'Tamil Nadu',
        line: match.line || '',
        id: match.id
      };
    }
    showingSavedAddressPage = false;
    toast('Address selected & autofilled ✓');
    renderStepView(false);
  };

  $('#btn-back-from-saved-list').onclick = window._closeSavedAddr;
  $('#btn-open-create-addr').onclick = () => {
    showingSavedAddressPage = 'new';
    renderStepView(false);
  };

  return;
      }

      // SUB-VIEW B: SEPARATE DEDICATED ADD NEW ADDRESS PAGE
      if(showingSavedAddressPage === 'new'){
        app.innerHTML = `
          <div class="max-w-2xl mx-auto space-y-5 animate-fadeIn">
            <div class="flex items-center justify-between px-1">
              <button type="button" id="btn-back-from-new-page" class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white hover:bg-gray-100 text-slate-800 font-bold text-xs shadow-soft transition">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"/></svg>
                <span>Back</span>
              </button>
              <span class="text-xs font-bold text-slate-500">New Address Details</span>
            </div>

            <form id="dedicated-new-addr-form" class="bg-white border border-gray-100 rounded-3xl p-5 sm:p-7 shadow-soft space-y-4">
              <div class="border-b pb-3">
                <h2 class="font-extrabold text-base text-slate-900">Add New Address</h2>
                <p class="text-xs text-gray-500 mt-0.5">Enter delivery details and click Save Address</p>
              </div>

              <div class="space-y-3 pt-1">
                ${input('d-name','Full name',`required placeholder="Recipient's Name"`)}
                ${input('d-phone','Mobile Number (10 digits)',`required pattern="[6-9][0-9]{9}" maxlength="10" placeholder="10-digit mobile number"`)}
                ${input('d-pin','Pincode',`required pattern="[1-9][0-9]{5}" maxlength="6" placeholder="6-digit pincode"`)}
                <div class="grid grid-cols-2 gap-3">
                  ${input('d-city','City / District',`required placeholder="City"`)}
                  ${input('d-state','State',`required value="Tamil Nadu"`)}
                </div>
                <label class="block text-xs font-semibold text-gray-700">Door No, Building Name, Street & Area
                  <textarea id="d-line" required rows="2" placeholder="Street, landmark, locality..." class="mt-1 w-full border border-gray-200 rounded-2xl p-3 text-xs outline-none focus:border-slate-900 font-medium"></textarea>
                </label>
              </div>

              <div class="pt-4 border-t flex gap-3">
                <button type="button" id="btn-cancel-create-addr" class="flex-1 py-3.5 px-4 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-slate-800 font-bold text-xs transition">
                  Cancel
                </button>
                <button type="submit" class="flex-[2] bg-slate-900 hover:bg-slate-800 text-white font-black py-3.5 px-4 rounded-full text-xs shadow-soft transition flex items-center justify-center gap-2">
                  <span>Save Address</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                </button>
              </div>
            </form>
          </div>
        `;

        $('#btn-back-from-new-page').onclick = () => {
          history.back();
        };
        $('#btn-cancel-create-addr').onclick = () => {
          history.back();
        };

        $('#dedicated-new-addr-form').onsubmit = async e => {
          e.preventDefault();
          const newEntry = {
            id: Date.now().toString(36),
            name: $('#d-name').value.trim(),
            phone: $('#d-phone').value.trim(),
            pincode: $('#d-pin').value.trim(),
            city: $('#d-city').value.trim(),
            state: $('#d-state').value.trim(),
            line: $('#d-line').value.trim(),
            def: !AL.length
          };
          addr = { ...newEntry };
          try {
            AL.push(newEntry);
            await setAddrs(AL);
          } catch(err){}
          toast('Address saved & selected ✓');
          showingSavedAddressPage = false;
          renderStepView(false);
        };

        return;
      }

      // MAIN VIEW: STEP 2 DELIVERY ADDRESS
      // 1st line: Choose Saved Address option
      // Below: Enter Address fields (autofilled if address chosen) + Next Payment option
      app.innerHTML = `
        <div class="max-w-2xl mx-auto space-y-5 animate-fadeIn">
          ${renderStepperHeader(2)}
          <form id="step-addr-form" class="bg-white border border-gray-100 rounded-3xl p-5 sm:p-7 shadow-soft space-y-4">
            <div class="border-b border-slate-100 pb-3.5">
              <h2 class="font-extrabold text-base sm:text-lg text-slate-900 leading-tight">Delivery Address</h2>
              <p class="text-xs text-slate-500 mt-0.5">Confirm or enter your delivery address</p>
            </div>

            <!-- Saved Address Quick Card + OR Divider -->
            ${AL.length ? `
              <div class="bg-white border border-slate-200 rounded-2xl p-3 sm:p-3.5 flex items-center justify-between gap-3 shadow-2xs">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-9 h-9 rounded-full bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  </span>
                  <div class="min-w-0">
                    ${addr.line ? `
                      <p class="text-xs sm:text-sm font-bold text-slate-900 truncate">${esc(addr.name)}</p>
                      <p class="text-[11px] text-slate-500 truncate mt-0.5">${esc(addr.line)}${addr.city ? ', ' + esc(addr.city) : ''}${addr.pincode ? ' - ' + esc(addr.pincode) : ''}</p>
                    ` : `<p class="text-xs font-bold text-slate-700 truncate">Select a saved address</p>`}
                  </div>
                </div>
                <button type="button" id="btn-open-saved-addr-page" class="shrink-0 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2.5 rounded-full transition shadow-sm flex items-center gap-1.5 active:scale-95 whitespace-nowrap">
                  <span>Choose Address</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </button>
              </div>
              <div class="flex items-center gap-3 py-0.5">
                <div class="h-px bg-slate-200 flex-1"></div>
                <span class="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">OR</span>
                <div class="h-px bg-slate-200 flex-1"></div>
              </div>
            ` : ''}

            <!-- Enter New Address Fields -->
            <div class="space-y-3">
              <h3 class="text-xs sm:text-sm font-extrabold text-slate-900">
                ${addr.line ? 'Delivery Address Details' : 'Enter New Address'}
              </h3>
              ${addrFieldsHtml(addr)}
            </div>

            <!-- Bottom Actions -->
            <div class="pt-2 flex items-center gap-3">
              <button type="button" id="btn-back-to-step1-bottom" class="py-3.5 px-5 sm:px-6 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs transition flex items-center justify-center gap-1.5 shrink-0">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                <span>Back</span>
              </button>
              <button type="submit" class="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-black py-3.5 px-5 rounded-full text-xs shadow-soft transition flex items-center justify-center gap-2 active:scale-[0.99]">
                <span>Proceed to Details</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>
            </div>
          </form>
        </div>
      `;

      const goBackStep1 = () => {
        history.back();
      };

      $('#btn-back-to-step1-bottom').onclick = goBackStep1;

      // Click "Choose Address" to open separate saved addresses page
      const openSavedBtn = $('#btn-open-saved-addr-page');
      if(openSavedBtn){
        openSavedBtn.onclick = () => {
          showingSavedAddressPage = 'list';
          pushCheckoutState(2, 'list');
          renderStepView();
        };
      }

      // Submit Form -> Saves to saved addresses in background & Proceeds instantly to Step 3 (Payment)
      $('#step-addr-form').onsubmit = e => {
        e.preventDefault();
        addr = {
          ...addr,
          name: $('#a-name').value.trim(),
          phone: $('#a-phone').value.trim(),
          pincode: $('#a-pin').value.trim(),
          city: $('#a-city').value.trim(),
          state: $('#a-state').value.trim(),
          line: $('#a-line').value.trim()
        };

        const existing = AL.find(x =>
          (x.line || '').trim().toLowerCase() === addr.line.toLowerCase() &&
          (x.pincode || '').trim() === addr.pincode
        );
        if(!existing){
          const newEntry = {
            ...addr,
            id: Date.now().toString(36),
            def: !AL.length
          };
          AL.push(newEntry);
          setAddrs([...AL]).catch(() => {});
        }

        currentStep = 3;
        pushCheckoutState(3, false);
        renderStepView();
      };

      return;
    }

    // ==========================================
    // STEP 3: ORDER DETAILS REVIEW (WITH EDIT ICONS)
    // ==========================================
    if(currentStep === 3){
      const editBtnCls = 'w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white flex items-center justify-center transition active:scale-95';
      const editIconSvg = '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';

      app.innerHTML = `
        <div class="max-w-2xl mx-auto space-y-5 animate-fadeIn">
          ${renderStepperHeader(3)}
          <div class="bg-white border border-gray-100 rounded-3xl p-5 sm:p-7 shadow-soft space-y-5">
            <div class="border-b border-slate-100 pb-3.5">
              <h2 class="font-extrabold text-base sm:text-lg text-slate-900 leading-tight">Order Details</h2>
              <p class="text-xs text-slate-500 mt-0.5">Review your items and delivery address</p>
            </div>

            <!-- 1. Ordered Products Breakdown -->
            <div class="space-y-2.5">
              <div class="flex items-center justify-between">
                <h3 class="text-xs font-black text-slate-800 uppercase tracking-wider">Ordered Items (${L.length})</h3>
                <button type="button" id="review-edit-items" aria-label="Edit items" class="${editBtnCls}">${editIconSvg}</button>
              </div>
              <div class="space-y-2.5 bg-slate-50 rounded-2xl p-3.5 border border-gray-100">
                ${L.map(l => `
                  <div class="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-gray-100 shadow-2xs">
                    <div class="flex items-center gap-3 min-w-0">
                      <img src="${img(l.p)}" alt="" class="w-12 h-14 object-cover rounded-lg bg-gray-50 border border-gray-200 shrink-0">
                      <div class="min-w-0">
                        <p class="font-bold text-xs text-slate-900 truncate">${esc(l.p.name)}</p>
                        <p class="text-[11px] text-gray-500 mt-0.5 font-medium">${inr(l.p.price)} × <b>${l.qty}</b></p>
                      </div>
                    </div>
                    <span class="font-black text-xs sm:text-sm text-slate-900 shrink-0">${inr(l.p.price * l.qty)}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- 2. Delivery Address Verification -->
            <div class="space-y-2.5">
              <div class="flex items-center justify-between">
                <h3 class="text-xs font-black text-slate-800 uppercase tracking-wider">Delivery Address</h3>
                <button type="button" id="review-edit-address" aria-label="Edit address" class="${editBtnCls}">${editIconSvg}</button>
              </div>
              <div class="bg-slate-50 rounded-2xl p-4 border border-gray-100 text-xs space-y-1 leading-relaxed">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="font-black text-sm text-slate-900">${esc(addr.name)}</span>
                  <span class="bg-white border border-gray-200 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-slate-700">+91 ${esc(addr.phone)}</span>
                </div>
                <p class="text-slate-700 font-medium mt-1">${esc(addr.line)}</p>
                <p class="text-slate-600 font-medium">${esc(addr.city)}, ${esc(addr.state)} - <span class="font-bold text-slate-900 font-mono">${esc(addr.pincode)}</span></p>
              </div>
            </div>

            <!-- 3. Items Summary -->
            <div class="bg-slate-50 rounded-2xl p-4 border border-gray-100 text-xs space-y-2">
              <div class="flex justify-between text-gray-600"><span>Items Total (${L.reduce((s,i)=>s+i.qty,0)} sarees)</span><span class="font-bold text-slate-900">${inr(sub)}</span></div>
              <div class="flex justify-between text-gray-600"><span>Delivery Charges</span><span class="text-emerald-700 font-bold">FREE</span></div>
              <div class="flex justify-between font-black text-sm sm:text-base border-t border-gray-200 pt-2 text-slate-900">
                <span>Subtotal</span>
                <span>${inr(sub)}</span>
              </div>
            </div>

            <!-- Bottom Actions -->
            <div class="pt-2 flex items-center gap-3">
              <button type="button" id="btn-back-to-step2-bottom" class="py-3.5 px-5 sm:px-6 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs transition flex items-center justify-center gap-1.5 shrink-0">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                <span>Back</span>
              </button>
              <button type="button" id="btn-to-step4" class="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-black py-3.5 px-5 rounded-full text-xs shadow-soft transition flex items-center justify-center gap-2 active:scale-[0.99]">
                <span>Proceed to Payment</span>
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>
            </div>
          </div>
        </div>
      `;

      $('#btn-back-to-step2-bottom').onclick = () => { history.back(); };
      $('#review-edit-items').onclick = () => { currentStep = 1; pushCheckoutState(1, false); renderStepView(); };
      $('#review-edit-address').onclick = () => { currentStep = 2; pushCheckoutState(2, false); renderStepView(); };
      $('#btn-to-step4').onclick = () => {
        currentStep = 4;
        pushCheckoutState(4, false);
        renderStepView();
      };

      return;
    }

    // ==========================================
    // STEP 4: PAYMENT DETAILS & PLACE ORDER
    // ==========================================
    if(currentStep === 4){
      const totalPayable = sub - d;
      const upiLink = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_NAME)}&am=${totalPayable}&cu=INR&tn=${encodeURIComponent((SET.brand?.name||'Thaarai Tex')+' order')}`;

      app.innerHTML = `
        <div class="max-w-2xl mx-auto space-y-5 animate-fadeIn pb-10">
          ${renderStepperHeader(4)}
          <div class="bg-white border border-gray-100 rounded-3xl p-5 sm:p-7 shadow-soft space-y-4">
            <div class="flex items-start gap-3 border-b border-slate-100 pb-3.5">
              <span class="w-9 h-9 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.9"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
              </span>
              <div>
                <h2 class="font-extrabold text-base sm:text-lg text-slate-900 leading-tight">Payment Details</h2>
                <p class="text-xs text-slate-500 mt-0.5">Choose your preferred payment method</p>
              </div>
            </div>

            <div class="space-y-3 pt-1">
              <!-- Cash on Delivery Option Card -->
              <label class="flex items-center gap-3.5 border-2 rounded-2xl p-4 cursor-pointer transition ${method === 'COD' ? 'border-slate-900 bg-slate-50/70 shadow-2xs' : 'border-slate-200 bg-white hover:bg-slate-50/50'}">
                <input type="radio" name="step-pm" value="COD" ${method === 'COD' ? 'checked' : ''} class="accent-slate-900 w-4 h-4 shrink-0">
                <span class="w-9 h-9 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg>
                </span>
                <span class="text-sm sm:text-base font-extrabold text-slate-900 flex-1 min-w-0">Cash on Delivery (COD)</span>
              </label>

              <!-- UPI / Online Payment Option Card -->
              <label class="flex items-center gap-3.5 border-2 rounded-2xl p-4 cursor-pointer transition ${method === 'UPI' ? 'border-slate-900 bg-slate-50/70 shadow-2xs' : 'border-slate-200 bg-white hover:bg-slate-50/50'}">
                <input type="radio" name="step-pm" value="UPI" ${method === 'UPI' ? 'checked' : ''} class="accent-slate-900 w-4 h-4 shrink-0">
                <span class="w-9 h-9 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 18h4"/><path d="M10 9l3 2.5L10 14"/></svg>
                </span>
                <span class="text-sm sm:text-base font-extrabold text-slate-900 flex-1 min-w-0 leading-snug">Online Payment (UPI)</span>
                <svg class="w-7 h-7 shrink-0" viewBox="0 0 36 38" fill="none" aria-label="BHIM UPI">
                  <polygon points="21,4 33,20 13,36" fill="#2E7D32"/>
                  <polygon points="15,2 26,18 6,35" fill="#F57C00"/>
                </svg>
              </label>
            </div>

            <!-- UPI details section -->
            <div id="step-upi-container" class="${method === 'UPI' ? '' : 'hidden'} border border-emerald-200 rounded-3xl p-5 bg-emerald-50/70 text-xs space-y-3.5 text-center">
              <div>
                <p class="text-xs text-emerald-900 font-medium">Pay exactly <b class="text-base font-black text-emerald-950">${inr(totalPayable)}</b> to this UPI ID:</p>
                <p class="font-mono bg-white border border-emerald-300 rounded-2xl py-2.5 font-black select-all text-sm text-slate-900 shadow-2xs mt-2">${esc(UPI_ID)}</p>
              </div>

              <div id="step-qr-box" class="flex justify-center py-2 bg-white rounded-2xl border border-emerald-100 p-3 max-w-[200px] mx-auto shadow-sm"></div>

              <div class="flex flex-col sm:flex-row gap-2 justify-center">
                <a id="step-upi-app-link" href="${upiLink}" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-5 rounded-full inline-flex items-center justify-center gap-1.5 shadow-sm text-xs transition">
                  <span>Open UPI App</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                </a>
              </div>

              <div class="text-left pt-2 space-y-2">
                <input id="step-pay-ss-input" type="file" accept="image/*" class="hidden">
                ${isUploadingScreenshot ? `
                  <div class="w-full bg-white border-2 border-dashed border-emerald-400 text-emerald-900 rounded-2xl p-3.5 space-y-2 shadow-2xs">
                    <div class="flex items-center justify-between gap-2 text-xs font-bold">
                      <span class="flex items-center gap-2">
                        <svg class="w-4 h-4 animate-spin text-emerald-600 shrink-0" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>
                        <span id="ss-upload-stage">${esc(uploadStageLabel)}</span>
                      </span>
                      <span class="text-[11px] font-extrabold text-emerald-700"><span id="ss-upload-pct">${uploadProgressPct}%</span> · <span id="ss-upload-size">${esc(uploadSizeLabel)}</span></span>
                    </div>
                    <div class="w-full h-1.5 bg-emerald-100 rounded-full overflow-hidden">
                      <div id="ss-upload-bar" class="h-full bg-emerald-600 rounded-full transition-all duration-150" style="width:${uploadProgressPct}%"></div>
                    </div>
                  </div>
                ` : (paymentScreenshot ? `
                  <div class="flex items-center gap-3 bg-white border border-emerald-300 rounded-2xl p-2.5 shadow-2xs">
                    <img src="${esc(paymentScreenshot.previewUrl)}" alt="Payment screenshot" class="w-12 h-12 rounded-xl object-cover border border-emerald-100 shrink-0">
                    <div class="flex-1 min-w-0">
                      <p class="text-xs font-bold text-slate-900 truncate">${esc(paymentScreenshot.name || 'Payment screenshot')}</p>
                      <p class="text-[10px] font-semibold text-emerald-700 mt-0.5">Screenshot uploaded ✓ ${paymentScreenshot.sizeLabel ? '· ' + esc(paymentScreenshot.sizeLabel) : ''}</p>
                    </div>
                    <button type="button" id="step-pay-ss-btn" class="text-[11px] font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full transition shrink-0">Change</button>
                  </div>
                ` : `
                  <button type="button" id="step-pay-ss-btn" class="w-full bg-white hover:bg-emerald-50 border-2 border-dashed border-emerald-400 text-emerald-900 font-extrabold py-3 px-4 rounded-2xl text-xs transition flex items-center justify-center gap-2 shadow-2xs active:scale-[0.99]">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/><polyline stroke-linecap="round" stroke-linejoin="round" points="16 8 12 4 8 8"/><line stroke-linecap="round" stroke-linejoin="round" x1="12" y1="4" x2="12" y2="16"/></svg>
                    <span>Upload Payment Screenshot</span>
                  </button>
                `)}
              </div>
            </div>

            </div>

          <!-- Card 2: Amount Details (with Coupon Box inside) -->
          <div class="bg-white border border-gray-100 rounded-3xl p-5 sm:p-6 shadow-soft space-y-4">
            <h3 class="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Amount Details</h3>
            <div class="flex gap-2">
              <div class="flex items-center gap-2.5 border border-slate-200 bg-slate-50/50 rounded-2xl px-3.5 py-2.5 flex-1 focus-within:bg-white focus-within:border-slate-900 focus-within:ring-1 focus-within:ring-slate-900 transition">
                <svg class="w-4 h-4 text-slate-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="m10 15 4-6"/></svg>
                <input id="step-cp" value="${esc(coupon)}" placeholder="Enter coupon code" class="w-full bg-transparent uppercase text-xs font-bold text-slate-900 placeholder:normal-case placeholder:font-medium placeholder:text-slate-400 outline-none">
              </div>
              <button type="button" id="step-cpb" class="bg-slate-900 hover:bg-slate-800 text-white px-5 rounded-2xl font-bold text-xs transition shadow-sm shrink-0">Apply</button>
            </div>
            <div class="bg-slate-50 rounded-2xl px-4 py-3.5 space-y-2 border border-slate-200/80">
              <div class="flex items-center justify-between text-xs text-slate-600">
                <span>Items Subtotal</span>
                <span class="font-bold text-slate-900">${inr(sub)}</span>
              </div>
              <div class="flex items-center justify-between text-xs text-emerald-700 font-bold">
                <span>Coupon Discount</span>
                <span>−${inr(d)}</span>
              </div>
              <div class="flex items-center justify-between text-xs text-slate-600">
                <span>Delivery Charges</span>
                <span class="text-emerald-700 font-bold">FREE</span>
              </div>
              <div class="flex items-center justify-between border-t border-slate-200/80 pt-2.5">
                <div class="flex items-center gap-2.5">
                  <svg class="w-5 h-5 text-slate-800 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>
                  <span class="text-xs sm:text-sm font-bold text-slate-700">Payable Amount:</span>
                </div>
                <span class="text-lg sm:text-xl font-black text-slate-900">${inr(totalPayable)}</span>
              </div>
            </div>
          </div>

          <!-- Bottom Actions -->
          <div class="pt-1 flex items-center gap-3">
            <button type="button" id="btn-back-to-step3-bottom" class="py-3.5 px-5 sm:px-6 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs transition flex items-center justify-center gap-1.5 shrink-0 shadow-soft">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
              <span>Back</span>
            </button>
            <button id="btn-final-confirm-order" type="button" class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3.5 px-5 rounded-full text-xs sm:text-sm shadow-lg transition flex items-center justify-center gap-2 active:scale-[0.99]">
              <span>Place Order · ${inr(totalPayable)}</span>
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
            </button>
          </div>
        </div>
      `;

      if(method === 'UPI' && window.QRCode){
        const qrEl = $('#step-qr-box');
        if(qrEl){
          qrEl.innerHTML = '';
          new QRCode(qrEl, { text: upiLink, width: 140, height: 140 });
        }
      }

      $('#step-cpb').onclick = async () => {
        coupon = $('#step-cp').value.trim().toUpperCase();
        await recalculateTotals();
        toast(coupon ? (d ? 'Coupon applied ✓' : 'Coupon not valid or minimum not met') : 'Coupon removed');
        renderStepView(false);
      };

      document.querySelectorAll('input[name=step-pm]').forEach(r => {
        r.onchange = () => {
          method = r.value;
          renderStepView(false);
        };
      });

      const ssBtn = $('#step-pay-ss-btn');
      const ssInput = $('#step-pay-ss-input');
      if(ssBtn && ssInput){
        ssBtn.onclick = () => ssInput.click();
        ssInput.onchange = async () => {
          const f = ssInput.files && ssInput.files[0];
          if(!f) return;
          if(!f.type.startsWith('image/')) return toast('Please select an image file');
          const fmtSize = b => b >= 1048576 ? (b / 1048576).toFixed(2) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
          uploadStageLabel = 'Compressing…';
          uploadSizeLabel = fmtSize(f.size);
          uploadProgressPct = 0;
          isUploadingScreenshot = true;
          renderStepView(false);

          const updateUI = (pct, sizeTxt, stageTxt) => {
            uploadProgressPct = pct;
            if(sizeTxt) uploadSizeLabel = sizeTxt;
            if(stageTxt) uploadStageLabel = stageTxt;
            const stEl = $('#ss-upload-stage');
            const pEl = $('#ss-upload-pct');
            const sEl = $('#ss-upload-size');
            const bEl = $('#ss-upload-bar');
            if(stEl && stageTxt) stEl.textContent = stageTxt;
            if(pEl) pEl.textContent = pct + '%';
            if(sEl && sizeTxt) sEl.textContent = sizeTxt;
            if(bEl) bEl.style.width = pct + '%';
          };

          // Compress in background using object URL (zero base64 RAM spike)
          const objUrl = URL.createObjectURL(f);
          const compressed = await new Promise(resolve => {
            const im = new Image();
            im.onload = () => {
              const maxSide = 1800;
              const scale = Math.min(1, maxSide / Math.max(im.width || 1, im.height || 1));
              const c = document.createElement('canvas');
              c.width = Math.max(1, Math.round(im.width * scale));
              c.height = Math.max(1, Math.round(im.height * scale));
              c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
              URL.revokeObjectURL(objUrl);
              const dataUrl = c.toDataURL('image/jpeg', 0.75);
              c.toBlob(blob => resolve({ blob, dataUrl }), 'image/jpeg', 0.75);
            };
            im.onerror = () => {
              URL.revokeObjectURL(objUrl);
              const fr = new FileReader();
              fr.onload = e => resolve({ blob: f, dataUrl: e.target.result });
              fr.onerror = () => resolve({ blob: f, dataUrl: '' });
              fr.readAsDataURL(f);
            };
            im.src = objUrl;
          });

          const uploadBlob = compressed.blob || f;
          const compressedSizeLabel = fmtSize(uploadBlob.size);
          updateUI(0, '0 KB / ' + compressedSizeLabel, 'Uploading…');

          let uploadedRef = null;
          if(sb && typeof SUPABASE_URL !== 'undefined' && typeof SUPABASE_ANON_KEY !== 'undefined'){
            try {
              const path = `payments/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
              let authToken = SUPABASE_ANON_KEY;
              try {
                const { data: sess } = await sb.auth.getSession();
                if(sess?.session?.access_token) authToken = sess.session.access_token;
              } catch(_){}

              const ok = await new Promise(resolve => {
                const xhr = new XMLHttpRequest();
                xhr.open('POST', `${SUPABASE_URL}/storage/v1/object/product-images/${path}`, true);
                xhr.setRequestHeader('apikey', SUPABASE_ANON_KEY);
                xhr.setRequestHeader('Authorization', `Bearer ${authToken}`);
                xhr.setRequestHeader('Content-Type', 'image/jpeg');
                xhr.setRequestHeader('x-upsert', 'true');
                xhr.upload.onprogress = e => {
                  if(e.lengthComputable && e.total > 0){
                    const pct = Math.min(99, Math.round((e.loaded / e.total) * 100));
                    updateUI(pct, `${fmtSize(e.loaded)} / ${fmtSize(e.total)}`, 'Uploading…');
                  }
                };
                xhr.onload = () => resolve(xhr.status >= 200 && xhr.status < 300);
                xhr.onerror = () => resolve(false);
                xhr.send(uploadBlob);
              });

              if(ok){
                uploadedRef = sb.storage.from('product-images').getPublicUrl(path).data.publicUrl;
              }
            } catch(_){}
          }

          if(!uploadedRef){
            uploadedRef = compressed.dataUrl;
          }
          updateUI(100, compressedSizeLabel, 'Uploading…');
          paymentScreenshot = { file: uploadBlob, previewUrl: compressed.dataUrl, name: f.name, sizeLabel: compressedSizeLabel, uploadedRef };
          setTimeout(() => {
            isUploadingScreenshot = false;
            toast('Screenshot uploaded ✓');
            renderStepView(false);
          }, 150);
        };
      }

      $('#btn-back-to-step3-bottom').onclick = () => {
        history.back();
      };

      // Final Confirm Click
      $('#btn-final-confirm-order').onclick = async () => {
        if(method === 'UPI' && isUploadingScreenshot){
          return toast('Please wait, screenshot is still uploading');
        }
        if(method === 'UPI' && !paymentScreenshot){
          return toast('Please upload your payment screenshot');
        }
        const b = $('#btn-final-confirm-order');
        b.disabled = true;
        b.innerHTML = `
          <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>
          <span>Placing Order…</span>
        `;

        try{
          if(!sb) throw new Error('Database connection missing');
          const paymentRef = (method === 'UPI' && paymentScreenshot) ? paymentScreenshot.uploadedRef : null;
          const orderItems = isBuyNow 
            ? [{ id: buyNowItem.id, qty: buyNowItem.qty }] 
            : cart.map(i => ({ id: i.id, qty: i.qty }));

          // Live stock & availability check before placing order
          const { data: liveProds } = await sb.from('products').select('id, name, stock, active').in('id', orderItems.map(i => i.id));
          for(const oi of orderItems){
            const lp = (liveProds || []).find(p => String(p.id) === String(oi.id));
            if(!lp || lp.active === false){
              toast((lp?.name || 'Product') + ' is no longer available');
              b.disabled = false;
              b.innerHTML = `<span>Place Order · ${inr(totalPayable)}</span><svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`;
              return;
            }
            if(Number(lp.stock || 0) < Number(oi.qty || 1)){
              toast(`Only ${Math.max(0, Number(lp.stock || 0))} available in stock for ${lp.name}`);
              b.disabled = false;
              b.innerHTML = `<span>Place Order · ${inr(totalPayable)}</span><svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`;
              return;
            }
          }

          let { data: orderId, error } = await sb.rpc('place_order_guest', {
            p_items: orderItems,
            p_address: addr,
            p_coupon: coupon || null,
            p_method: method,
            p_ref: paymentRef
          });

          if(error && method === 'UPI' && /utr|upi|transaction|ref/i.test(error.message || '')){
            const fallbackRef = ('SS' + Date.now().toString(36).toUpperCase()).slice(0, 12);
            const retry = await sb.rpc('place_order_guest', {
              p_items: orderItems,
              p_address: addr,
              p_coupon: coupon || null,
              p_method: method,
              p_ref: fallbackRef
            });
            orderId = retry.data;
            error = retry.error;
            if(!error && orderId && paymentRef){
              try { await sb.from('orders').update({ payment_ref: paymentRef }).eq('id', orderId); } catch(_){}
            }
          }

          if(error){
            toast(error.message);
            b.disabled = false;
            b.innerHTML = `<span>Place Order · ${inr(totalPayable)}</span><svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`;
            return;
          }

          const owner = profile()?.phone || addr.phone;
          await sb.rpc('set_order_account', { p_id: orderId, p_account: owner });
          if(!profile()) await setProfile(addr.name, addr.phone);
          const L2 = await getAddrs();
          if(!L2.some(x => x.line === addr.line && x.pincode === addr.pincode)){
            await setAddrs([...L2, { ...addr, id: Date.now().toString(36), def: !L2.length }]);
          }

          if(isBuyNow){
            buyNowItem = null;
          } else {
            cart = [];
            saveCart();
          }
          OC = { list: [] };

          // Show dedicated full-screen blank page animation for order placed
          window.scrollTo({ top: 0, behavior: 'instant' });
          $('#tabbar')?.classList.add('hidden');

          document.body.innerHTML = `
            <div class="fixed inset-0 z-[999999] bg-white flex flex-col items-center justify-center text-center p-6 select-none animate-fadeIn">
              <div class="py-4">
                <svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                  <circle class="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                  <path class="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                </svg>
              </div>
              <h1 class="text-3xl font-black text-slate-950 tracking-tight mt-3">Order Placed Successfully!</h1>
              <p class="text-sm font-semibold text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
                உங்கள் ஆர்டர் வெற்றிகரமாகப் பதிவானது.<br>
                Order No: <span class="font-mono font-black text-slate-900 text-base">#${esc(String(orderId).slice(0,8).toUpperCase())}</span>
                ${method==='UPI'?'<br><span class="text-emerald-700 font-bold text-xs mt-1 inline-block">We will verify your UPI payment shortly.</span>':''}
              </p>
              <p class="text-[11px] text-slate-400 mt-6 font-medium animate-pulse">Redirecting to your orders...</p>
            </div>
          `;

          // Automatically close after 3 seconds and go to orders tab
          setTimeout(() => {
            location.href = '#/account/orders';
            location.reload();
          }, 3000);
          return;

        } catch(err){
          toast(err.message || 'Error placing order');
          b.disabled = false;
          b.textContent = 'Confirm & Place Order · ' + inr(totalPayable);
        }
      };

      return;
    }
  }

  // Live item quantity adjuster handler in Step 1
  app.onclick = async e => {
    // Quantity modifier buttons in Step 1
    const qbtn = e.target.closest('[data-cq]');
    if(qbtn){
      const id = qbtn.dataset.cq;
      const delta = Number(qbtn.dataset.d);
      if(isBuyNow){
        const max = buyNowItem.p.stock || 10;
        const next = buyNowItem.qty + delta;
        if(next < 1) return toast('Minimum 1 quantity required');
        if(next > max) return toast(`Only ${max} available in stock`);
        buyNowItem.qty = next;
        L[0].qty = next;
        await recalculateTotals();
        renderStepView(false);
      } else {
        const itm = cart.find(x => x.id === id);
        if(!itm) return;
        const line = L.find(l => l.id === id);
        const max = line?.p?.stock || 10;
        const next = itm.qty + delta;
        if(next < 1){
          const ok = await showModalDialog({
            title: 'Remove Saree?',
            message: 'Are you sure you want to remove this saree from your order?',
            confirmText: 'Remove',
            cancelText: 'Keep in Order',
            danger: true
          });
          if(ok){
            cart = cart.filter(x => x.id !== id);
            saveCart();
            L = await cartLines();
            if(!L.length){ location.hash = '#/cart'; return; }
            await recalculateTotals();
            renderStepView(false);
          }
          return;
        }
        if(next > max) return toast(`Only ${max} available in stock`);
        itm.qty = next;
        line.qty = next;
        saveCart();
        await recalculateTotals();
        renderStepView(false);
      }
    }
  };

  renderStepView(false);
}

let confirmArmed = false;
