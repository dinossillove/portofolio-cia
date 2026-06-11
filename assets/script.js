// 🎨 Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
  AOS.init({ once: true, offset: 50 });
});

// ✨ Global Sparkle Generator
document.addEventListener('mousemove', function(e) {
  if (Math.random() < 0.85) return;

  const container = document.getElementById('global-sparkle-container');
  if (!container) return;

  const sparkle = document.createElement('div');
  const magic = ['✨', '🌸', '🪄', '💖'];
  
  sparkle.innerHTML = magic[Math.floor(Math.random() * magic.length)];
  sparkle.className = 'sparkle-anim pointer-events-none text-lg';
  sparkle.style.left = e.clientX + 'px';
  sparkle.style.top = e.clientY + 'px';
  
  container.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1200);
});

// 🌙 Modal Controls
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  
  modal.classList.remove('hidden');
  setTimeout(() => {
    const content = modal.querySelector('.modal-content');
    if (content) content.style.transform = 'scale(1)';
  }, 10);
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  
  const content = modal.querySelector('.modal-content');
  if (content) content.style.transform = 'scale(0.95)';
  
  setTimeout(() => {
    modal.classList.add('hidden');
  }, 200);
  document.body.style.overflow = 'auto';
}

// Close modal on outside click
window.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal')) {
    closeModal(e.target.id);
  }
});

// 🎯 Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});
