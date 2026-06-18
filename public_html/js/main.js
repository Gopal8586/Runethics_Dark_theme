
const navbar = document.getElementById('mainNavbar');
if (navbar) {
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
(function () {
  const links = document.querySelectorAll('.navbar-nav .nav-link');
  const current = location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === current || (current === 'index.html' && href === 'index.html')) {
      link.style.color = 'white';
      link.style.borderBottom = '2px solid var(--brand-primary)';
    }
  });
})();
(function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible', 'active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in-up, .reveal').forEach(el => observer.observe(el));
})();
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const isPercent = el.dataset.suffix === '%';
  const isPlus = el.dataset.suffix === '+';
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start) + (isPercent ? '%' : isPlus ? '+' : '');
    if (start >= target) clearInterval(timer);
  }, 16);
}
(function () {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        animateCounter(el, parseInt(el.dataset.counter), 1800);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => obs.observe(el));
})();
(function () {
  const bars = document.querySelectorAll('.progress-bar-fill');
  if (!bars.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => obs.observe(b));
})();
document.querySelectorAll('.btn-brand').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;top:${e.clientY - rect.top - size/2}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});
(function () {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
  function animate() {
    curX += (mouseX - curX) * 0.1;
    curY += (mouseY - curY) * 0.1;
    glow.style.left = curX + 'px';
    glow.style.top  = curY + 'px';
    requestAnimationFrame(animate);
  }
  animate();
})();
(function () {
  const container = document.getElementById('floating-tags');
  if (!container) return;
  const tags = ['ISO 9001','ISO 27001','ISO 14001','ISO 45001','ISO 22000','ISO 13485','ISO 50001','ISO 21001','Compliance','Audit Ready','Certified','Quality'];
  function spawnTag() {
    const tag = document.createElement('div');
    tag.className = 'ftag';
    tag.textContent = tags[Math.floor(Math.random() * tags.length)];
    tag.style.left = Math.random() * 95 + '%';
    const duration = 12 + Math.random() * 10;
    tag.style.animationDuration = duration + 's';
    tag.style.animationDelay = '0s';
    container.appendChild(tag);
    setTimeout(() => tag.remove(), duration * 1000);
  }
  for (let i = 0; i < 5; i++) setTimeout(() => spawnTag(), i * 2000);
  setInterval(spawnTag, 3500);
})();
(function () {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
(function () {
  const tabBtns = document.querySelectorAll('.std-tab-btn');
  const tabPanels = document.querySelectorAll('.std-tab-panel');
  if (!tabBtns.length) return;
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById('panel-' + target);
      if (panel) panel.classList.add('active');
    });
  });
})();
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
});
document.addEventListener('DOMContentLoaded', () => {
  const isoSection = document.getElementById('iso-standards');
  if (isoSection) {
    const cards = Array.from(isoSection.querySelectorAll('.col, .col-md-6'));
    const loadMoreBtn = document.getElementById('loadMoreIsoBtn');
    let currentVisible = 6;
    if (cards.length > currentVisible) {
      cards.forEach((card, index) => {
        if (index >= currentVisible) {
          card.style.display = 'none';
        }
      });
      if (loadMoreBtn) {
        loadMoreBtn.style.display = 'inline-block';
        loadMoreBtn.addEventListener('click', (e) => {
          e.preventDefault();
          for (let i = currentVisible; i < currentVisible + 6 && i < cards.length; i++) {
            cards[i].style.display = 'block';
            cards[i].style.opacity = '0';
            setTimeout(() => {
              cards[i].style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              cards[i].style.opacity = '1';
            }, 50);
          }
          currentVisible += 6;
          if (currentVisible >= cards.length) {
            loadMoreBtn.style.display = 'none';
          }
        });
      }
    }
  }
});

// Cost Estimator Logic
(function () {
  const form = document.getElementById('costEstimatorForm');
  const result = document.getElementById('estimatorResult');
  if (form && result) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      
      const size = document.getElementById('est-size').value;
      const iso = document.getElementById('est-iso').options[document.getElementById('est-iso').selectedIndex].text;
      const industry = document.getElementById('est-industry').value;
      const email = document.getElementById('est-email').value;
      
      if (!email) return;
      
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i data-lucide="loader-2" class="spin-icon" style="width:18px;height:18px;animation:spin 1s linear infinite;"></i> Processing...';
      if (window.lucide) lucide.createIcons();
      btn.disabled = true;
      
      try {
        const response = await fetch('/estimate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ size, iso, industry, email })
        });
        const data = await response.json();
        
        if (data.success) {
          form.classList.add('d-none');
          result.classList.remove('d-none');
          result.classList.add('fade-in-up', 'visible');
        } else {
          alert('Failed to send request. Please try again.');
          btn.innerHTML = originalText;
          btn.disabled = false;
          if (window.lucide) lucide.createIcons();
        }
      } catch (err) {
        alert('Network error. Please check your connection and try again.');
        btn.innerHTML = originalText;
        btn.disabled = false;
        if (window.lucide) lucide.createIcons();
      }
    });
  }
})();

// Progress bar animation observer
(function () {
  const bars = document.querySelectorAll('.progress-animated');
  if (!bars.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Retrigger animation
        entry.target.style.animation = 'none';
        entry.target.offsetHeight; /* trigger reflow */
        entry.target.style.animation = null; 
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  bars.forEach(b => obs.observe(b));
})();
// ISO in 30 Seconds Hover Logic
(function () {
  const steps = document.querySelectorAll('.iso-step-hover');
  const descBox = document.getElementById('iso-30-desc');
  if (!steps.length || !descBox) return;

  const defaultText = descBox.textContent;

  steps.forEach(step => {
    step.addEventListener('mouseenter', () => {
      const desc = step.getAttribute('data-desc');
      if (desc) {
        descBox.style.opacity = '0';
        setTimeout(() => {
          descBox.textContent = desc;
          descBox.style.opacity = '1';
        }, 150);
      }
    });

    step.addEventListener('mouseleave', () => {
      descBox.style.opacity = '0';
      setTimeout(() => {
        descBox.textContent = defaultText;
        descBox.style.opacity = '1';
      }, 150);
    });
  });
})();

// Learning Widget Collapsible Logic
(function() {
  const widget = document.querySelector('.learning-widget');
  if (!widget) return;
  const link = widget.querySelector('a');
  
  widget.addEventListener('click', function(e) {
    if (!widget.classList.contains('expanded')) {
      e.preventDefault(); // Stop navigation on first click
      widget.classList.add('expanded');
    }
  });

  // Collapse if clicked outside
  document.addEventListener('click', function(e) {
    if (!widget.contains(e.target)) {
      widget.classList.remove('expanded');
    }
  });
})();
