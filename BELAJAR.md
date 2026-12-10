# Peta Belajar samThrift

## File dan tanggung jawab

- **`app.html`** — struktur halaman: header, kartu produk, kontak, dan dialog. Atribut `data-*` menghubungkan tombol ke JavaScript.
- **`style.css`** — tampilan. Token `--primary`, `--bg`, `--br`, dan `--text` di `:root` adalah palet; `var(--nama)` memakai token tanpa mengulang kode warna.
- **`products.js`** — sumber data produk dan fungsi format harga/URL WhatsApp.
- **`cart.js`** — isi keranjang, penyimpanan browser, badge, daftar, total, dan checkout.
- **`product-details.js`** — isi dialog detail produk dan tombol tambah dari kartu/dialog.
- **`search.js`** — buka pencarian dan saring kartu saat pengguna mengetik.
- **`navigation.js`** — menu ponsel, navbar saat scroll, dan ikon Feather.

## Urutan kerja

Urutan `<script>` di bagian bawah `app.html` penting: `products.js` membuat data/fungsi bersama dulu; `cart.js` menyiapkan keranjang; `product-details.js` memakai fungsi keranjang. Navigasi dan pencarian tidak saling bergantung.

## Alur satu produk

1. Tombol detail memakai `data-product="baju"` atau `data-product="jeans"`. Nilainya harus sama dengan kunci produk di `products.js`.
2. `product-details.js` mencari data dengan ID itu dan mengisi dialog. Nama, harga, ukuran, dan deskripsi tidak diduplikasi di JavaScript.
3. Tombol tambah memanggil `SamThrift.addToCart(id)`.
4. `cart.js` menyimpan jumlah per ID. `renderCart()` memperbarui badge, daftar, total, dan tautan checkout.
5. Checkout membuat draf pesan ke WhatsApp toko; pembeli tetap menekan **Kirim** di WhatsApp.

## Kalau mengubah produk

1. Edit nama, merek, ukuran, harga, kondisi, gambar, atau deskripsi di `products.js`.
2. Pastikan `data-product` dan `data-add-to-cart` pada kartu `app.html` memakai ID yang sama.
3. Perbarui `data-search` agar produk bisa ditemukan dengan nama/merek/ukuran baru.

Nomor toko ada di `whatsappNumber` dalam `products.js`. Warna ada di token `:root` dalam `style.css`.

## Konsep JavaScript

- **IIFE** (`(() => { ... })()`) membatasi variabel lokal setiap fitur agar tidak bentrok.
- **`window.SamThrift`** menjadi tempat berbagi data/fungsi antar berkas JavaScript biasa.
- **`localStorage`** menyimpan keranjang di browser ini; bukan database server.
- **Event delegation** di `<ul>` keranjang menangani tombol yang dibuat ulang saat daftar dirender.
