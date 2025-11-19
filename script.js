document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Mencegah form melakukan refresh halaman standar
    event.preventDefault();

    // Mengambil nilai input
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Validasi sederhana (memastikan semua terisi)
    if (name && email && password) {
        // Opsional: Menyimpan nama pengguna di Local Storage agar bisa dipanggil nanti
        localStorage.setItem('webgisUser', name);

        // Tampilkan pesan sukses (bisa dihapus jika ingin langsung masuk)
        alert(`Selamat datang, ${name}! Mengarahkan ke Peta...`);

        // REDIRECT KE NEXTGIS
        window.location.href = "https://sukma.nextgis.com/resource/36/display?panel=layers";
    } else {
        alert("Mohon lengkapi semua data!");
    }
});