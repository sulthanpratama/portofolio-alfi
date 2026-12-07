
// Menampilkan pesan ketika website dibuka
window.addEventListener("load", function() {
    console.log("Website Portofolio Berhasil Dibuka!");
});

// Efek klik navigasi
const menuLinks = document.querySelectorAll(".navbar a");

menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Menu diklik: " + link.textContent);
    });
});
