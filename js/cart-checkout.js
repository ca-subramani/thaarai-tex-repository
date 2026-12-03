<!DOCTYPE html>
<html lang="ta">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<meta name="theme-color" content="#e42636">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Thaarai Tex">
<link rel="manifest" href="manifest.json">
<title>Thaarai Tex | Pure Sarees & Handloom</title>
<meta name="description" content="Handloom silk and cotton sarees direct from weavers. Free delivery, Cash on Delivery.">
<script src="https://cdn.tailwindcss.com/3.4.17"></script>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap" rel="stylesheet">
<script>
  try {
    localStorage.removeItem('tt_theme');
    document.documentElement.classList.remove('dark');
  } catch(e){}
</script>
<style>
html,body{overflow-x:hidden;max-width:100%}
body{font-family:'Plus Jakarta Sans','Noto Sans Tamil',system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;background-color:#f8fafc}
*{min-width:0}
h1,h2,h3,p,label,td,li{overflow-wrap:anywhere}
.text-xs,.text-sm,.text-base,.text-lg,.text-xl{line-height:1.65!important}
.text-\[10px\],.text-\[11px\]{line-height:1.5!important}
.text-2xl,.text-3xl,.text-4xl{line-height:1.3!important}
.line-clamp-1,.line-clamp-2{line-height:1.6!important}
input,select,textarea{font-size:16px!important}
.rounded-2xl{border-radius:1.25rem!important}
.rounded-3xl{border-radius:1.75rem!important}
.shadow-soft{box-shadow:0 10px 30px -5px rgba(0,0,0,0.05),0 4px 12px -2px rgba(0,0,0,0.02)!important}
.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{scrollbar-width:none}
#brand{max-width:55vw;overflow:hidden;cursor:pointer}
.checkmark-circle{stroke-dasharray:166;stroke-dashoffset:166;stroke-width:2.5;stroke-miterlimit:10;stroke:#10b981;fill:none;animation:stroke .6s cubic-bezier(.65,0,.45,1) forwards}
.checkmark{width:76px;height:76px;border-radius:50%;display:block;stroke-width:3;stroke:#10b981;stroke-miterlimit:10;margin:0 auto;box-shadow:inset 0 0 0 #10b981;animation:fill .4s ease-in-out .4s forwards,scale .3s ease-in-out .9s both}
.checkmark-check{transform-origin:50% 50%;stroke-dasharray:48;stroke-dashoffset:48;animation:stroke .3s cubic-bezier(.65,0,.45,1) .8s forwards}
@keyframes stroke{100%{stroke-dashoffset:0}}
@keyframes scale{0%,100%{transform:none}50%{transform:scale3d(1.1,1.1,1)}}
@keyframes fill{100%{box-shadow:inset 0 0 0 38px rgba(16,185,129,.12)}}
.lens-zoom-container{position:relative;overflow:hidden;cursor:default;touch-action:pan-y}
#hd-lightbox{touch-action:pan-y}

/* Smooth hero model cutout blend */
.hero-model-cutout {
  -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%);
  mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%);
  object-fit: contain;
  pointer-events: none;
}

/* Toast Checkmark using exact same animation as Order Placed */
.toast-checkmark {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: block;
  stroke-width: 3.5;
  stroke: #10b981;
  stroke-miterlimit: 10;
  box-shadow: inset 0 0 0 #10b981;
  animation: fill .4s ease-in-out .35s forwards, scale .3s ease-in-out .75s both;
  flex-shrink: 0;
}
.toast-checkmark-circle {
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  stroke-width: 3.5;
  stroke-miterlimit: 10;
  stroke: #10b981;
  fill: none;
  animation: stroke .5s cubic-bezier(.65,0,.45,1) forwards;
}
.toast-checkmark-check {
  transform-origin: 50% 50%;
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  stroke-width: 4.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke: #10b981;
  animation: stroke .3s cubic-bezier(.65,0,.45,1) .55s forwards;
}

/* Toast Warning Exclamation (!) Animation */
.toast-warn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: block;
  stroke-width: 3.5;
  stroke: #f59e0b;
  stroke-miterlimit: 10;
  animation: scale .3s ease-in-out .7s both;
  flex-shrink: 0;
}
.toast-warn-circle {
  stroke-dasharray: 166;
  stroke-dashoffset: 166;
  stroke-width: 3.5;
  stroke-miterlimit: 10;
  stroke: #f59e0b;
  fill: none;
  animation: stroke .5s cubic-bezier(.65,0,.45,1) forwards;
}
.toast-warn-bar {
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
  stroke-width: 4.5;
  stroke-linecap: round;
  stroke: #f59e0b;
  animation: stroke .25s cubic-bezier(.65,0,.45,1) .48s forwards;
}
.toast-warn-dot {
  stroke-dasharray: 4;
  stroke-dashoffset: 4;
  stroke-width: 5;
  stroke-linecap: round;
  stroke: #f59e0b;
  animation: stroke .15s cubic-bezier(.65,0,.45,1) .68s forwards;
}

/* Chrome-Style Black & Green Neon Loading Line */
#neon-loader {
  transition: opacity 0.22s ease-out, visibility 0.22s ease-out;
}
.tt-neon-bar {
  background: linear-gradient(90deg, #090d16 0%, #059669 45%, #10b981 80%, #34d399 100%);
  box-shadow: 0 0 10px rgba(16, 185, 129, 0.75), 0 0 4px rgba(5, 150, 105, 0.5);
  will-change: width;
}

/* Full-screen Brand Splash Screen */
#tt-splash {
  background: #000000;
  transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.4s ease-out;
}
#tt-splash.tt-splash-hide {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
@keyframes ttMonoT1 {
  0% { opacity: 0; transform: scale(0.9); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes ttMonoT2 {
  0%, 10% { opacity: 0; transform: scale(0.9); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes ttWordPart1 {
  0% { max-width: 0.35em; opacity: 0; }
  100% { max-width: 5.5em; opacity: 1; }
}
@keyframes ttWordPart2 {
  0% { max-width: 0; opacity: 0; }
  100% { max-width: 2.2em; opacity: 1; }
}
@keyframes ttSilkThread {
  0% { opacity: 0; transform: scaleX(0); filter: drop-shadow(0 0 0 rgba(16,185,129,0)); }
  45% { opacity: 1; filter: drop-shadow(0 0 12px rgba(52,211,153,0.95)); }
  100% { opacity: 1; transform: scaleX(1); filter: drop-shadow(0 0 4px rgba(16,185,129,0.5)); }
}
.tt-sp-t1, .tt-sp-t2, .tt-sp-p1, .tt-sp-p2, .tt-sp-thread { opacity: 0; }
.tt-sp-p1, .tt-sp-p2 {
  display: inline-block;
  overflow: hidden;
  white-space: pre;
  vertical-align: bottom;
}
.tt-sp-p1 { max-width: 0.35em; }
.tt-sp-p2 { max-width: 0; }
.tt-sp-thread { transform-origin: center; transform: scaleX(0); }
#tt-splash.tt-sp-play .tt-sp-t1 { animation: ttMonoT1 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
#tt-splash.tt-sp-play .tt-sp-t2 { animation: ttMonoT2 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
#tt-splash.tt-sp-play .tt-sp-p1 { animation: ttWordPart1 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.5s forwards; }
#tt-splash.tt-sp-play .tt-sp-p2 { animation: ttWordPart2 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.55s forwards; }
#tt-splash.tt-sp-play .tt-sp-thread { animation: ttSilkThread 1.0s cubic-bezier(0.22, 1, 0.36, 1) 0.5s forwards; }
</style>
</head>
<body class="text-gray-900 antialiased selection:bg-slate-900 selection:text-white">

<div id="tt-splash" class="fixed inset-0 z-[99999] flex items-center justify-center px-6 text-center select-none touch-none">
  <div class="inline-flex flex-col items-center">
    <h1 class="inline-flex items-baseline text-white text-3xl sm:text-5xl font-extrabold tracking-tight leading-none" style="font-family:'Plus Jakarta Sans',system-ui,sans-serif">
      <span class="tt-sp-t1">T</span><span class="tt-sp-p1">haarai </span><span class="tt-sp-t2">T</span><span class="tt-sp-p2">ex</span>
    </h1>
    <div class="tt-sp-thread w-28 sm:w-40 h-[2.5px] mt-3 rounded-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-600"></div>
  </div>
</div>
<script>
(function(){
  var el = document.getElementById('tt-splash');
  if(!el) return;
  var s = location.search || '', h = location.hash || '';
  var isPreview = (window.self !== window.top) || s.indexOf('adminPreview=1') !== -1;
  var isOAuth = s.indexOf('code=') !== -1 || h.indexOf('code=') !== -1 || h.indexOf('access_token=') !== -1 || h.indexOf('refresh_token=') !== -1;
  try {
    if(!isOAuth && sessionStorage.getItem('tt_oauth_pending') === '1') isOAuth = true;
    if(isPreview || isOAuth || sessionStorage.getItem('tt_splash_shown') === '1'){
      el.style.display = 'none';
      el.remove();
      return;
    }
    sessionStorage.setItem('tt_splash_shown', '1');
  } catch(e) {}
  var tc = document.querySelector('meta[name="theme-color"]');
  var origTc = tc ? tc.getAttribute('content') : '';
  document.documentElement.style.backgroundColor = '#000000';
  document.body.style.backgroundColor = '#000000';
  if(tc) tc.setAttribute('content', '#000000');
  var started = false;
  function startSplash(){
    if(started) return;
    started = true;
    requestAnimationFrame(function(){
      requestAnimationFrame(function(){
        el.classList.add('tt-sp-play');
        setTimeout(function(){
          document.documentElement.style.backgroundColor = '';
          document.body.style.backgroundColor = '';
          if(tc && origTc) tc.setAttribute('content', origTc);
          el.classList.add('tt-splash-hide');
          setTimeout(function(){ if(el && el.parentNode) el.parentNode.removeChild(el); }, 450);
        }, 2100);
      });
    });
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', startSplash, { once: true });
    setTimeout(startSplash, 600);
  } else {
    startSplash();
  }
})();
</script>

<header class="bg-white/95 backdrop-blur sticky top-0 z-40 border-b border-gray-100">
  <div class="max-w-6xl mx-auto px-4 py-3.5 flex items-center gap-3">
    <button id="nav-back" type="button" aria-label="Go back" class="sm:hidden grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gray-100 bg-white text-gray-700 shadow-soft"><svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg></button>
    <a href="#/" id="brand" class="flex flex-col select-none"></a>
    <form id="sf" class="flex-1 hidden sm:block max-w-md mx-auto">
      <div class="relative">
        <input id="q" placeholder="சேலைகளைத் தேடுங்கள்… Search sarees" class="w-full bg-[#f1f5f9] rounded-full py-2.5 pl-10 pr-5 outline-none text-xs border border-transparent focus:border-slate-300 focus:bg-white transition">
        <svg class="w-4 h-4 text-gray-400 absolute left-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3" stroke-width="1.8" stroke-linecap="round"/></svg>
      </div>
    </form>
    <nav class="flex items-center gap-1.5 ml-auto text-sm">
      <button id="msb" aria-label="Search" class="sm:hidden w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-700 hover:bg-gray-100"><svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button>
      <a href="#/shop" id="top-shop-link" class="hidden sm:block px-4 py-2 rounded-full hover:bg-gray-100 font-semibold text-xs text-gray-700">Shop</a>
      <a href="#/login" id="lgn" class="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-100 font-semibold text-xs text-gray-700 transition">
        <svg viewBox="0 0 24 24" class="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span id="lgn-txt">Login</span>
      </a>
      <a href="#/cart" aria-label="Bag" class="relative w-10 h-10 rounded-full flex items-center justify-center bg-slate-900 text-white sm:w-auto sm:px-4 sm:flex sm:items-center sm:gap-2 shadow-soft hover:bg-slate-800 transition"><svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg><span class="cc absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 grid place-items-center hidden">0</span></a>
    </nav></div>
  <div id="msearch" class="hidden px-4 pb-3 sm:hidden"><form id="sf2"><input id="q2" placeholder="Search sarees…" class="w-full bg-[#f1f5f9] rounded-full py-2.5 px-4 outline-none text-xs"></form></div>
  <!-- Chrome-Style Black & Green Neon Loading Line Below Header -->
  <div id="neon-loader" class="absolute bottom-0 inset-x-0 h-[3px] overflow-hidden opacity-0 pointer-events-none" style="visibility:hidden">
    <div id="neon-loader-bar" class="tt-neon-bar h-full w-0 rounded-r-full"></div>
  </div>
</header>

<main id="app" class="max-w-6xl mx-auto px-4 pt-5 pb-28 min-h-[75vh]"></main>
<footer id="foot" class="bg-slate-900 text-gray-300 text-xs pt-8 pb-28 sm:pb-8 mt-10"></footer>

<nav id="tabbar" class="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-gray-100 grid grid-cols-5 text-[10px] font-semibold max-w-lg mx-auto sm:rounded-t-3xl sm:shadow-soft sm:border-x" style="padding-bottom:env(safe-area-inset-bottom)">
  <a href="#/" data-tb="/" class="tb relative flex flex-col items-center gap-1 py-2 text-gray-400"><svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg><span>Home</span></a>
  <a href="#/shop" data-tb="/shop" class="tb relative flex flex-col items-center gap-1 py-2 text-gray-400"><svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg><span>Shop</span></a>
  <a href="#/cart" data-tb="/cart" class="tb relative flex flex-col items-center gap-1 py-2 text-gray-400"><svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg><span>Bag</span></a>
  <a href="#/account/orders" data-tb="/account/orders|/account/order-detail" class="tb relative flex flex-col items-center gap-1 py-2 text-gray-400"><svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg><span>Orders</span></a>
  <a href="#/login" data-tb="/account/hub|/account/profile|/account/addresses|/account/wishlist|/login" id="tbp" class="tb relative flex flex-col items-center gap-1 py-2 text-gray-400"><svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span>Profile</span></a>
</nav>

<div id="toast" class="fixed bottom-20 sm:bottom-6 inset-x-3 sm:inset-x-0 sm:mx-auto w-auto sm:w-fit sm:max-w-[90vw] z-[10000000] pointer-events-none will-change-transform" style="visibility:hidden;transform:translate3d(0,calc(100% + 96px),0) scale(0.92)">
  <div class="pointer-events-auto w-full sm:w-fit flex items-center gap-2.5 rounded-2xl sm:rounded-full bg-slate-900 pl-4 pr-3 sm:pl-5 sm:pr-3.5 py-3 border border-slate-700/80 shadow-lg">
    <div id="toast-icon" class="shrink-0">
      <svg class="toast-checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
        <circle class="toast-checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
        <path class="toast-checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
      </svg>
    </div>
    <span id="toast-msg" class="text-xs font-bold text-white tracking-tight select-none flex-1"></span>
    <button id="toast-close" type="button" aria-label="Close" class="shrink-0 ml-1 w-6 h-6 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition">
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>
  </div>
</div>
<!-- Back navigation is permanently locked to Shop tab (no exit popups) -->

<script src="js/config.js?v=20261203"></script>
<script src="js/settings.js?v=20261203"></script>
<script src="js/home-shop.js?v=20261203"></script>
<script src="js/product.js?v=20261203"></script>
<script src="js/cart-checkout.js?v=20261203h"></script>
<script src="js/auth-account.js?v=20261203"></script>
<script src="js/router.js?v=20261203"></script>
</body>
</html>
