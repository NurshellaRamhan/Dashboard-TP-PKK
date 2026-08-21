document.addEventListener('DOMContentLoaded', async () => {
  const userEmail = document.getElementById('userEmail');
  const btnLogout = document.getElementById('btnLogout');
  const tableBody = document.getElementById('tableBody');

  // Modal elements
  const modal = document.getElementById('addModal');
  const btnAdd = document.getElementById('btnAdd');
  const btnCloseModal = document.getElementById('btnCloseModal');
  const addForm = document.getElementById('addForm');
  const btnSubmitForm = document.getElementById('btnSubmitForm');

  // Cek sesi login (custom, dari tabel admin)
  const sessionData = localStorage.getItem('admin_session');
  if (!sessionData) {
    window.location.href = 'login.html';
    return;
  }

  const session = JSON.parse(sessionData);
  userEmail.textContent = session.email;

  // Load data kegiatan
  await loadKegiatan();

  btnLogout.addEventListener('click', () => {
    localStorage.removeItem('admin_session');
    window.location.href = 'login.html';
  });

  // Modal logic
  btnAdd.addEventListener('click', () => {
    addForm.reset();
    modal.classList.add('active');
  });

  btnCloseModal.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  // Submit form tambah kegiatan
  addForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const date = document.getElementById('date').value;
    const summary = document.getElementById('summary').value;
    const imageFile = document.getElementById('image').files[0];

    if (!imageFile) {
      alert('Pilih gambar terlebih dahulu!');
      return;
    }

    btnSubmitForm.textContent = 'Mengunggah & Menyimpan...';
    btnSubmitForm.disabled = true;

    try {
      // 1. Generate nama file unik
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

      // 2. Upload file ke Storage Supabase (bucket bernama 'kegiatan')
      const { data: uploadData, error: uploadError } = await supabaseClient
        .storage
        .from('kegiatan')
        .upload(fileName, imageFile);

      if (uploadError) throw uploadError;

      // 3. Ambil URL Publik dari file yang baru diupload
      const { data: publicUrlData } = supabaseClient
        .storage
        .from('kegiatan')
        .getPublicUrl(fileName);
        
      const imageUrl = publicUrlData.publicUrl;

      // 4. Simpan data ke tabel database
      const { data, error } = await supabaseClient
        .from('kegiatan')
        .insert([
          { title, date, summary, image: imageUrl }
        ])
        .select();

      if (error) throw error;

      modal.classList.remove('active');
      await loadKegiatan();

    } catch (error) {
      alert('Gagal menambah data: ' + error.message);
    } finally {
      btnSubmitForm.textContent = 'Simpan';
      btnSubmitForm.disabled = false;
    }
  });

  // Fungsi memuat tabel kegiatan
  async function loadKegiatan() {
    tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Memuat data...</td></tr>';

    try {
      // Ambil data terbaru di urutan atas
      const { data, error } = await supabaseClient
        .from('kegiatan')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;

      tableBody.innerHTML = '';

      if (data.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center;">Belum ada kegiatan.</td></tr>';
        return;
      }

      data.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><img src="${item.image}" alt="Foto" onerror="this.src='assets/images/placeholder.jpg'"></td>
          <td style="font-weight: 500;">${item.title}</td>
          <td>${formatDate(item.date)}</td>
          <td>
            <button class="btn btn-danger btn-sm" onclick="deleteKegiatan(${item.id})">
              <i class="ph ph-trash"></i> Hapus
            </button>
          </td>
        `;
        tableBody.appendChild(tr);
      });

    } catch (error) {
      tableBody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: red;">Error: ${error.message}</td></tr>`;
    }
  }

  // Fungsi helper format tanggal
  function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
  }

  // Ekspos fungsi delete ke window agar bisa dipanggil dari HTML onclick
  window.deleteKegiatan = async function (id) {
    if (confirm('Yakin ingin menghapus kegiatan ini?')) {
      try {
        const { error } = await supabaseClient
          .from('kegiatan')
          .delete()
          .eq('id', id);

        if (error) throw error;
        await loadKegiatan();
      } catch (error) {
        alert('Gagal menghapus data: ' + error.message);
      }
    }
  };

});
