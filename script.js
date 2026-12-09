const menuButton = document.querySelector(".nav__hamburger-wrapper");
const menuIcon = document.querySelector(".nav__hamburger-icon");
const navLinks = document.querySelector(".nav__links");
const navBackdrop = document.querySelector(".nav__backdrop");

function closeMenu() {
    navLinks.classList.remove("is-open");
    navBackdrop.classList.remove("is-open");
    menuIcon.src = "./assets/images/icon-menu.svg";
    menuButton.setAttribute("aria-expanded", "false");
}

function openMenu() {
    navLinks.classList.add("is-open");
    navBackdrop.classList.add("is-open");
    menuIcon.src = "./assets/images/icon-close.svg";
    menuButton.setAttribute("aria-expanded", "true");
}

menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.contains("is-open");

    if (isOpen) {
        closeMenu();
    } else {
        openMenu();
    }
});

navBackdrop.addEventListener("click", closeMenu);

// 1. Cari tombol dan panel menunya
// 2. Kalau tombol diklik:
//    - Cek menu lagi kebuka atau ketutup
//    - Tambah/hapus class is-open
//    - Ganti ikonnya