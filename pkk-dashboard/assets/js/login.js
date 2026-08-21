document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('registerNo');
  const submitBtn = document.getElementById('submitBtn');
  const errorMessage = document.getElementById('errorMessage');
  const errorText = document.getElementById('errorText');

  // Cek apakah user sudah login, jika ya, lempar ke admin.html
  checkSession();

  function checkSession() {
    const session = localStorage.getItem('admin_session');
    if (session) {
      window.location.href = 'admin.html';
    }
  }

  function showError(msg) {
    errorText.textContent = msg;
    errorMessage.style.display = 'flex';
  }

  function hideError() {
    errorMessage.style.display = 'none';
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideError();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
      showError('Harap isi Email dan No Register PKK');
      return;
    }

    // Ubah state tombol
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Memproses... <i class="ph ph-spinner ph-spin"></i>';
    submitBtn.disabled = true;

    try {
      const { data, error } = await supabaseClient
        .from('admin')
        .select('*')
        .eq('email', email)
        .eq('no_register_pkk', password)
        .single();

      if (error || !data) {
        throw new Error('Kredensial tidak valid. Periksa Email dan No Register PKK Anda.');
      }

      // Login sukses
      localStorage.setItem('admin_session', JSON.stringify(data));
      window.location.href = 'admin.html';

    } catch (error) {
      let msg = error.message;
      if (msg.includes('fetch')) {
        msg = 'Gagal terhubung ke server. Pastikan URL dan Key Supabase di supabase-config.js sudah benar.';
      }
      showError(msg);

      // Kembalikan tombol
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
    }
  });
});
