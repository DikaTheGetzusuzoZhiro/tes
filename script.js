/* EDIT BAGIAN INI SESUAI TOKO KAMU */
const STORE = {
  name: 'EXRY SERVICE',
  // Ganti dengan nomor WhatsApp kamu. Gunakan kode negara tanpa tanda +, contoh: 6281234567890
  whatsapp: '6281234567890',
  prices: { age: 'Rp 25.000', mic: 'Rp 25.000', region: 'Rp 25.000' }
};

document.title = `${STORE.name} — Roblox Services`;
document.querySelectorAll('#brandName, #footerName').forEach(el => el.textContent = STORE.name);
document.querySelectorAll('[data-price]').forEach(el => el.textContent = STORE.prices[el.dataset.price] || 'Hubungi admin');
document.getElementById('year').textContent = new Date().getFullYear();
const waUrl = (message) => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;
const generalMessage = `Halo ${STORE.name}, saya ingin bertanya tentang layanan Roblox.`;
['heroWa','bottomWa','floatWa'].forEach(id => document.getElementById(id).href = waUrl(generalMessage));
const toast = document.getElementById('toast');
document.querySelectorAll('.order-btn').forEach(button => button.addEventListener('click', () => {
  const service = button.dataset.service;
  const price = STORE.prices[service === 'Ubah Umur Roblox' ? 'age' : service === 'Verifikasi On Mic' ? 'mic' : 'region'];
  const message = `Halo ${STORE.name}, saya ingin order layanan: ${service}. Harga tertera: ${price}. Mohon info ketentuan dan prosesnya.`;
  toast.classList.add('show');
  setTimeout(() => { toast.classList.remove('show'); window.open(waUrl(message), '_blank', 'noopener,noreferrer'); }, 350);
}));
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }));
