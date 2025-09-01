// ---- Theme toggle (persisted) ----
(function(){
    const toggle = document.getElementById('themeToggle');
    const label = document.getElementById('themeLabel');
    const saved = localStorage.getItem('theme');
    if(saved){ document.documentElement.setAttribute('data-theme', saved); }
    const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';
    const sync = () => { toggle.setAttribute('aria-checked', isLight() ? 'false':'true'); label.textContent = isLight() ? 'Light' : 'Dark'; };
    sync();
    toggle.addEventListener('click', () => {
      const next = isLight() ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      sync();
    });
  })();
  
  // ---- Ripple Button ----
  document.querySelectorAll('.btn-ripple').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left; const y = e.clientY - rect.top;
      const span = document.createElement('span');
      span.className = 'ripple-circle';
      span.style.left = x + 'px'; span.style.top = y + 'px';
      btn.appendChild(span);
      span.addEventListener('animationend', () => span.remove());
    });
  });
  
  // ---- Like Toggle ----
  (function(){
    const heart = document.querySelector('.heart');
    const status = document.getElementById('likeStatus');
    heart.addEventListener('click', () => {
      const active = heart.classList.toggle('active');
      heart.setAttribute('aria-pressed', active ? 'true' : 'false');
      status.textContent = active ? 'Liked' : 'Not liked';
    });
    heart.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); heart.click(); }
    });
  })();
  
  // ---- Copy to Clipboard + Toast ----
  function showToast(msg){
    const wrap = document.getElementById('toasts');
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateY(8px)'; }, 1600);
    setTimeout(() => t.remove(), 2000);
  }
  (function(){
    const input = document.getElementById('copyInput');
    const btn = document.getElementById('copyBtn');
    btn.addEventListener('click', async () => {
      try{
        await navigator.clipboard.writeText(input.value);
        showToast('Copied to clipboard');
      }catch(err){
        showToast('Copy failed');
      }
    });
  })();
  
  // ---- Email validation ----
  (function(){
    const email = document.getElementById('email');
    const status = document.getElementById('status');
    const update = () => {
      if(!email.value){ status.textContent = ''; email.removeAttribute('aria-invalid'); return; }
      if(email.validity.valid){ status.textContent = 'Looks good!'; status.className = 'status valid'; email.setAttribute('aria-invalid','false'); }
      else{ status.textContent = 'Please enter a valid email.'; status.className = 'status invalid'; email.setAttribute('aria-invalid','true'); }
    };
    email.addEventListener('input', update);
    email.addEventListener('blur', update);
  })();
  
  // ---- Skeleton loader (simulate async) ----
  (function(){
    const box = document.getElementById('skeletonCard');
    setTimeout(() => {
      box.classList.remove('skeleton');
      box.setAttribute('aria-busy','false');
      box.innerHTML = `
        <div style="display:flex; gap:12px; padding:14px; align-items:center">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          <div>
            <div style="font-weight:700">Loaded card title</div>
            <div class="muted">This content replaced the skeleton after a delay.</div>
          </div>
        </div>`;
    }, 1200);
  })();
  
  // ---- Reveal on scroll ----
  (function(){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); } });
    }, { threshold: 0.2 });
    document.querySelectorAll('.reveal').forEach(el=> io.observe(el));
  
    const wrap = document.getElementById('boxWrap');
    document.getElementById('addBoxes').addEventListener('click', () => {
      for(let i=0;i<6;i++){
        const b = document.createElement('div');
        b.style.height = '46px'; b.className = 'reveal';
        b.style.background = 'var(--panel)'; b.style.border = '1px solid var(--border)'; b.style.borderRadius = '10px';
        wrap.appendChild(b); io.observe(b);
      }
    });
  })();