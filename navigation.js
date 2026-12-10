/* Navigasi: menu ponsel, navbar saat scroll, dan ikon Feather. */
(() => {
  const menuButton = document.querySelector("#menu");
  const primaryNav = document.querySelector("#primary-nav");
  const navbar = document.querySelector(".navbar");

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Buka menu" : "Tutup menu");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Buka menu");
      primaryNav.classList.remove("is-open");
    });
  });

  // Navbar baru muncul setelah pengguna mulai menggulir halaman.
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("muncul", window.scrollY > 50);
  });

  if (window.feather) window.feather.replace();
})();
