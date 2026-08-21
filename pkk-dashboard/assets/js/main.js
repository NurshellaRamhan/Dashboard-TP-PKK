document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.classList.replace('ph-list', 'ph-x');
      } else {
        icon.classList.replace('ph-x', 'ph-list');
      }
    });
  }

  // Fetch and Render Kegiatan Terbaru
  const kegiatanGrid = document.querySelector('.kegiatan-grid');

  if (kegiatanGrid) {
    // Determine whether to show all or top 3
    const isAll = kegiatanGrid.classList.contains('kegiatan-grid-all');
    let query = supabaseClient.from('kegiatan').select('*').order('date', { ascending: false });
    
    if (!isAll) {
      query = query.limit(3);
    }

    query.then(({ data, error }) => {
      if (error) {
        throw error;
      }
      
      kegiatanGrid.innerHTML = '';
      
      if (!data || data.length === 0) {
        kegiatanGrid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">Belum ada kegiatan.</div>';
        return;
      }

      data.forEach(item => {
        const dateObj = new Date(item.date);
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const formattedDate = dateObj.toLocaleDateString('id-ID', options);

        const card = document.createElement('div');
        card.className = 'kegiatan-card';
        card.innerHTML = `
          <div class="kegiatan-img-wrapper">
            <img src="${item.image}" alt="${item.title}" class="kegiatan-img" loading="lazy" onerror="this.src='assets/images/placeholder.jpg'">
          </div>
          <div class="kegiatan-content">
            <div class="kegiatan-date">
              <i class="ph ph-calendar-blank"></i>
              <span>${formattedDate}</span>
            </div>
            <h3 class="kegiatan-title">${item.title}</h3>
            <p class="kegiatan-desc">${item.summary}</p>
            <a href="kegiatan-detail.html?id=${item.id}" class="kegiatan-link">
              Baca Selengkapnya
              <i class="ph ph-arrow-right"></i>
            </a>
          </div>
        `;
        kegiatanGrid.appendChild(card);
      });
    }).catch(error => {
      console.error('Error fetching kegiatan data:', error);
      kegiatanGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 2rem; color: var(--text-secondary);">
          Gagal memuat data kegiatan. Silakan periksa koneksi Supabase.
        </div>
      `;
    });
  }

  // Hero Slider
  const slides = document.querySelectorAll('.hero-slider .slide');
  let currentSlide = 0;

  if (slides.length > 0) {
    setInterval(() => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }, 5000); // Ganti gambar setiap 5 detik
  }

  // Fetch and Render Kegiatan Detail
  const kegiatanDetailContainer = document.querySelector('.kegiatan-detail-container');
  if (kegiatanDetailContainer) {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (id) {
      supabaseClient.from('kegiatan').select('*').eq('id', id).single()
        .then(({ data: item, error }) => {
          if (error || !item) {
            kegiatanDetailContainer.innerHTML = `<div class="text-center padding-4">Kegiatan tidak ditemukan.</div>`;
            return;
          }
          
          const dateObj = new Date(item.date);
          const options = { year: 'numeric', month: 'long', day: 'numeric' };
          const formattedDate = dateObj.toLocaleDateString('id-ID', options);
          
          document.title = item.title + " - PKK Kelurahan Selili";
          
          kegiatanDetailContainer.innerHTML = `
            <div class="kegiatan-detail-header text-center mb-8">
              <span class="hero-tag mb-4" style="margin: 0 auto 1.5rem; display: table;">Detail Kegiatan</span>
              <h1 class="section-title center">${item.title}</h1>
              <div class="kegiatan-date mt-4" style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; color: var(--pkk-green); font-weight: 600;">
                <i class="ph ph-calendar-blank"></i>
                <span>${formattedDate}</span>
              </div>
            </div>
            <div class="kegiatan-detail-img mb-8">
              <img src="${item.image}" alt="${item.title}" onerror="this.src='assets/images/placeholder.jpg'" style="width: 100%; max-height: 500px; object-fit: cover; border-radius: 20px; box-shadow: var(--shadow-lg);">
            </div>
            <div class="kegiatan-detail-content" style="font-size: 1.1rem; color: var(--text-secondary); line-height: 1.8;">
              <p>${item.summary}</p>
              <p class="mt-4">
                Kegiatan ini merupakan bagian dari upaya berkelanjutan Pemberdayaan dan Kesejahteraan Keluarga (PKK) Kelurahan Selili dalam mendukung visi dan misi organisasi, serta memberikan dampak positif yang langsung dirasakan oleh masyarakat.
              </p>
            </div>
            <div class="mt-8 text-center" style="margin-top: 3rem;">
              <a href="kegiatan.html" class="btn btn-outline" style="display: inline-flex; align-items: center; gap: 0.5rem;"><i class="ph ph-arrow-left"></i> Kembali ke Daftar Kegiatan</a>
            </div>
          `;
        })
        .catch(err => {
          console.error(err);
          kegiatanDetailContainer.innerHTML = `<div class="text-center padding-4">Gagal memuat detail kegiatan.</div>`;
        });
    } else {
      kegiatanDetailContainer.innerHTML = `<div class="text-center padding-4">ID Kegiatan tidak valid.</div>`;
    }
  }
});
