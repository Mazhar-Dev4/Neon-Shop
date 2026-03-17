// Cursor
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  function animateCursor() {
    cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
    rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  document.querySelectorAll('a, button, .product-card, .cat-card').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width = '60px'; ring.style.height = '60px'; ring.style.borderColor = 'var(--neon-pink)'; });
    el.addEventListener('mouseleave', () => { ring.style.width = '40px'; ring.style.height = '40px'; ring.style.borderColor = 'rgba(0,245,255,0.5)'; });
  });

  // Progress bar
  window.addEventListener('scroll', () => {
    const p = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    document.getElementById('progressBar').style.width = p + '%';
  });

  // Reveal on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Cart
  let cartItems = 0;
  function addToCart() {
    cartItems++;
    const c = document.getElementById('cartCount');
    c.textContent = cartItems;
    c.style.transform = 'scale(1.5)';
    setTimeout(() => c.style.transform = 'scale(1)', 300);
  }
  function cartPulse() {
    const btn = document.querySelector('.nav-cart');
    btn.style.boxShadow = '0 0 40px var(--neon-pink)';
    setTimeout(() => btn.style.boxShadow = '', 500);
  }

  // Mobile Menu
  function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
  }

  // Timer
  let h = 8, m = 34, s = 59;
  function tick() {
    s--; if (s < 0) { s = 59; m--; if (m < 0) { m = 59; h--; if (h < 0) { h = 23; } } }
    document.getElementById('timerH').textContent = String(h).padStart(2,'0');
    document.getElementById('timerM').textContent = String(m).padStart(2,'0');
    document.getElementById('timerS').textContent = String(s).padStart(2,'0');
  }
  setInterval(tick, 1000);

  // Particles
  function createParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (Math.random() * 10 + 8) + 's';
    p.style.animationDelay = Math.random() * 5 + 's';
    p.style.width = p.style.height = Math.random() * 3 + 1 + 'px';
    const colors = ['var(--neon-cyan)', 'var(--neon-pink)', 'var(--neon-purple)'];
    p.style.background = colors[Math.floor(Math.random()*3)];
    document.getElementById('particles').appendChild(p);
    setTimeout(() => p.remove(), 18000);
  }
  setInterval(createParticle, 600);
  for (let i = 0; i < 10; i++) createParticle();

  // Sale number animation
  let salePercent = 70;
  setInterval(() => {
    salePercent = [50, 60, 70, 80][Math.floor(Math.random()*4)];
    const el = document.getElementById('saleNum');
    el.style.transform = 'scale(1.1)';
    el.textContent = salePercent + '%';
    setTimeout(() => el.style.transform = 'scale(1)', 300);
  }, 3000);

  // Newsletter button
  document.querySelector('.nl-btn').addEventListener('click', function() {
    const inp = document.querySelector('.nl-input');
    if (inp.value) {
      this.textContent = '✓ JOINED!';
      this.style.background = 'var(--neon-cyan)';
      inp.value = '';
      setTimeout(() => { this.textContent = 'SUBSCRIBE'; this.style.background = ''; }, 3000);
    }
  });