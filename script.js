function welcomeMessage() {
    alert("🌿 Selamat datang di Healthy Life! Ayo mulai hidup sehat dari sekarang.");
}

document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();

    alert("✅ Pesan berhasil dikirim!");

    this.reset();
});