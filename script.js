/* Pengaturan TAMA STORE */
const STORE = {
  name: 'TAMA STORE',
  whatsapp: '62895622910871',
  prices: { age: 'Rp 25.000', mic: 'Rp 25.000', region: 'Rp 25.000' }
};

document.title = `${STORE.name} — Layanan Roblox Bandung`;
document.querySelectorAll('#brandName, #footerName').forEach(el => el.textContent = STORE.name);
document.querySelectorAll('[data-price]').forEach(el => el.textContent = STORE.prices[el.dataset.price] || 'Hubungi admin');
document.getElementById('year').textContent = new Date().getFullYear();
const waUrl = message => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;
const generalMessage = `Halo ${STORE.name}, saya ingin bertanya tentang layanan Roblox. Boleh minta informasi layanan dan harganya?`;
['heroWa','bottomWa','floatWa'].forEach(id => document.getElementById(id).href = waUrl(generalMessage));
const toast = document.getElementById('toast');
document.querySelectorAll('.order-btn').forEach(button => button.addEventListener('click', () => {
  const service = button.dataset.service;
  const key = service === 'Ubah Umur Roblox' ? 'age' : service === 'Verifikasi On Mic' ? 'mic' : 'region';
  const message = `Halo ${STORE.name}, saya tertarik dengan layanan ${service}. Harga yang tercantum ${STORE.prices[key]}. Mohon informasi persyaratan, proses resmi, ketersediaan, dan total biayanya.`;
  toast.classList.add('show');
  window.setTimeout(() => { toast.classList.remove('show'); window.open(waUrl(message), '_blank', 'noopener,noreferrer'); }, 220);
}));
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu'); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }));
const revealTargets = document.querySelectorAll('.section, .service-card, .feature, .faq-list details, .cta, .hero-showcase');
revealTargets.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
  revealTargets.forEach(el => observer.observe(el));
} else revealTargets.forEach(el => el.classList.add('is-visible'));
