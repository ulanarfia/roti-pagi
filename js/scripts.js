// GANTI dengan URL Web App dari Google Apps Script (akhirannya /exec)
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyd2qvGvUMWv2NcCgR3TfewJDb7BUNfpP5X2vetz2KTfZ3a9PbObi46wBoYPKA0rxTP/exec";

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  const shrink = () => nav.classList.toggle("navbar-shrink", window.scrollY > 0);
  shrink();
  document.addEventListener("scroll", shrink);

  // Tutup menu HP setelah link diklik (kecuali tombol dropdown)
  const menu = document.getElementById("navbarResponsive");
  menu.querySelectorAll(".nav-link:not(.dropdown-toggle), .dropdown-item").forEach(a =>
    a.addEventListener("click", () => {
      if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }));

  new SimpleLightbox({ elements: "#portfolio a.portfolio-box" });

  // Tanggal pengambilan minimal hari ini
  const now = new Date();
  document.getElementById("k-tgl").min =
    new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  document.querySelectorAll(".form-pesan").forEach(form => {
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const btn = form.querySelector("button");
      const status = form.querySelector(".status");
      const data = new URLSearchParams(new FormData(form));
      data.append("sheet", form.dataset.sheet);
      btn.disabled = true;
      status.textContent = "Mengirim...";
      try {
        const res = await fetch(SCRIPT_URL, { method: "POST", body: data });
        const hasil = await res.json();
        if (hasil.result !== "success") throw new Error(hasil.message);
        status.textContent = "Pesanan terkirim. Kami akan menghubungi lewat WhatsApp.";
        form.reset();
      } catch (err) {
        status.textContent = "Pesanan belum terkirim. Cek koneksi lalu coba lagi.";
        console.error(err);
      } finally {
        btn.disabled = false;
      }
    });
  });
});
