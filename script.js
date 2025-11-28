// --- Accordion Logic untuk Bagian Potensi ---
document.addEventListener("DOMContentLoaded", function() {
    // Menggunakan class yang sesuai dengan struktur HTML final
    const accordions = document.querySelectorAll(".accordion-header");

    accordions.forEach(acc => {
        acc.addEventListener("click", function() {
            // Toggle class active
            this.classList.toggle("active");

            // Buka atau tutup panel
            const panel = this.nextElementSibling;
            
            // Mengatur max-height untuk efek slide (open/close)
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null; // Tutup
                panel.style.padding = '0 20px'; // Hapus padding horizontal saat tertutup
            } else {
                // Tambahkan padding vertikal saat terbuka, lalu atur max-height
                panel.style.padding = '20px 20px'; 
                panel.style.maxHeight = panel.scrollHeight + 40 + "px"; // Buka sesuai tinggi konten (+40 untuk padding)
            }
        });
    });
});

// --- Smooth Scroll untuk Navbar (Agar tidak lompat kasar) ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Hanya berlaku untuk link internal, bukan link ke file berbeda (seperti yang kamu minta)
        if (this.hostname === location.hostname || this.pathname === location.pathname) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if(targetElement){
                // Scroll dengan offset sedikit agar tidak tertutup Navbar
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        }
    });
});

(function () {
  const navContainer = document.querySelector('.navbar-container');
  function handleNavOnScroll() {
    if (!navContainer) return;
    const header = document.querySelector('.header');
    const headerH = header ? Math.ceil(header.getBoundingClientRect().height) : 0;
    const threshold = Math.max(0, headerH - 30); // sebelum mencapai header bawah, angkat navbar
    if (window.scrollY > threshold) navContainer.classList.add('scrolled');
    else navContainer.classList.remove('scrolled');
  }
  window.addEventListener('scroll', handleNavOnScroll, { passive: true });
  window.addEventListener('resize', handleNavOnScroll);
  // run once to set initial state
  handleNavOnScroll();
})();