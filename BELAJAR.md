# Peta Belajar samThrift

## File dan tanggung jawab

- **`index.html`** — struktur halaman: header, kartu produk, kontak, dan dialog. Atribut `data-*` menghubungkan tombol ke JavaScript.
- **`style.css`** — tampilan. Token `--primary`, `--bg`, `--br`, dan `--text` di `:root` adalah palet; `var(--nama)` memakai token tanpa mengulang kode warna.
- **`products.js`** — sumber data produk dan fungsi format harga/URL WhatsApp.
- **`cart.js`** — isi keranjang, penyimpanan browser, badge, daftar, total, dan checkout.
- **`product-details.js`** — isi dialog detail produk dan tombol tambah dari kartu/dialog.
- **`search.js`** — buka pencarian dan saring kartu saat pengguna mengetik.
- **`navigation.js`** — menu ponsel, navbar saat scroll, dan ikon Feather.

## Urutan kerja

Urutan `<script>` di bagian bawah `index.html` penting: `products.js` membuat data/fungsi bersama dulu; `cart.js` menyiapkan keranjang; `product-details.js` memakai fungsi keranjang. Navigasi dan pencarian tidak saling bergantung.

Urutan dimuat sebagai berikut:

1. `products.js` membuat `window.SamThrift.products`, `window.SamThrift.formatPrice`, dan `window.SamThrift.whatsappUrl`.
2. `cart.js` membaca keranjang dan membuat `window.SamThrift.addToCart`.
3. `product-details.js` memakai data serta fungsi keranjang yang sudah tersedia.
4. `navigation.js` mengatur menu dan navbar.
5. `search.js` mengatur panel pencarian dan penyaringan kartu.

## Alur satu produk

1. Tombol detail memakai `data-product="baju"` atau `data-product="jeans"`. Nilainya harus sama dengan kunci produk di `products.js`.
2. `product-details.js` mencari data dengan ID itu dan mengisi dialog. Nama, harga, ukuran, dan deskripsi tidak diduplikasi di JavaScript.
3. Tombol tambah memanggil `SamThrift.addToCart(id)`.
4. `cart.js` menyimpan jumlah per ID. `renderCart()` memperbarui badge, daftar, total, dan tautan checkout.
5. Checkout membuat draf pesan ke WhatsApp toko; pembeli tetap menekan **Kirim** di WhatsApp.

## Kalau mengubah produk

1. Edit nama, merek, ukuran, harga, kondisi, gambar, atau deskripsi di `products.js`.
2. Pastikan `data-product` dan `data-add-to-cart` pada kartu `index.html` memakai ID yang sama.
3. Perbarui `data-search` agar produk bisa ditemukan dengan nama/merek/ukuran baru.

Nomor toko ada di `whatsappNumber` dalam `products.js`. Warna ada di token `:root` dalam `style.css`.

## Konsep JavaScript

- **IIFE** (`(() => { ... })()`) membatasi variabel lokal setiap fitur agar tidak bentrok.
- **`window.SamThrift`** menjadi tempat berbagi data/fungsi antar berkas JavaScript biasa.
- **`localStorage`** menyimpan keranjang di browser ini; bukan database server.
- **Event delegation** di `<ul>` keranjang menangani tombol yang dibuat ulang saat daftar dirender.
- **DOM** adalah representasi elemen HTML yang bisa dibaca atau diubah oleh JavaScript.
- **`document.querySelector()`** mencari satu elemen berdasarkan selector CSS, misalnya `#cart-dialog` atau `.navbar`.
- **`document.querySelectorAll()`** mencari semua elemen yang cocok, lalu dapat diproses dengan `forEach`.
- **`addEventListener("click", ...)`** menjalankan fungsi saat elemen diklik.
- **`dataset`** membaca atribut `data-*`. Contohnya `data-product="baju"` dibaca sebagai `button.dataset.product`.
- **Object** menyimpan data dalam pasangan kunci dan nilai, misalnya `{ name: "Baju Tempur", price: 70000 }`.
- **Arrow function** ditulis dengan bentuk `(nilai) => ...` sebagai fungsi singkat.

## Fungsi penting di setiap berkas

### `products.js`

- `shop.products` menyimpan semua data produk dalam satu objek.
- `Object.freeze(...)` mencegah objek produk diganti atau ditambahkan isinya sesudah dibuat.
- `shop.formatPrice(amount)` mengubah angka menjadi format rupiah, misalnya `70000` menjadi `Rp 70.000`.
- `Intl.NumberFormat("id-ID")` mengatur format angka menurut bahasa Indonesia.
- `shop.whatsappUrl(message)` mengubah teks pesanan menjadi URL WhatsApp dan memakai `encodeURIComponent` agar spasi serta karakter khusus aman di URL.

### `cart.js`

- `loadCart()` mengambil keranjang dari `localStorage` dan memeriksa apakah datanya valid.
- `saveCart()` menyimpan keranjang ke `localStorage` sebagai JSON.
- `checkoutMessage()` membuat teks ringkasan produk dan total untuk WhatsApp.
- `makeQuantityButton(...)` membuat tombol `+`, `−`, atau `Hapus` dengan atribut data.
- `renderCart()` memperbarui seluruh tampilan keranjang: badge, daftar, jumlah barang, total, dan link checkout.
- `shop.addToCart(productId)` menambah satu jumlah produk ke keranjang.
- Event pada `cartList` menangani penambahan, pengurangan, dan penghapusan produk yang dibuat ulang oleh `renderCart()`.

### `product-details.js`

- `openProduct(productId)` mencari data produk, mengisi elemen dialog, membuat link WhatsApp, lalu membuka dialog.
- Tombol `[data-product]` membuka detail produk.
- Tombol `[data-add-to-cart]` menambah produk dan menampilkan teks sementara `Ditambahkan`.
- Tombol `dialog-add-to-cart` menambah produk yang sedang dipilih di dialog.
- `dialog.close()` menutup dialog, sedangkan `dialog.showModal()` membukanya sebagai dialog modal.

### `navigation.js`

- Tombol `#menu` membuka atau menutup menu pada tampilan ponsel.
- `aria-expanded` memberi tahu status terbuka/tertutup pada pembaca layar.
- `classList.toggle(...)` menambah atau menghapus nama kelas CSS.
- Klik tautan menutup menu kembali agar navigasi terlihat bersih.
- Event `scroll` menambah kelas `muncul` pada navbar jika posisi gulir melebihi `50 px`.
- `window.feather.replace()` mengubah elemen `<i data-feather="...">` menjadi ikon SVG dari Feather.

### `search.js`

- `normalize(value)` mengubah teks menjadi huruf kecil, menghapus aksen, dan membuang spasi di tepinya.
- `filterCards()` menyaring kartu berdasarkan teks pencarian pada `data-search` dan isi kartu.
- `setSearchOpen(isOpen)` membuka atau menutup panel pencarian serta memindahkan fokus ke input.
- Tombol hapus mengosongkan pencarian dan menjalankan penyaringan ulang.
- Tombol `Escape` mengosongkan pencarian dan menutup panel.
- `card.hidden = true` menyembunyikan kartu, sedangkan `hidden = false` menampilkannya kembali.

## Konsep HTML penting

- `<header>`, `<main>`, `<section>`, dan `<footer>` memberi struktur dan arti pada bagian halaman.
- `<nav>` berisi tautan navigasi.
- `<button type="button">` membuat tombol yang tidak mengirim formulir.
- `<dialog>` menyediakan jendela detail atau keranjang yang dapat dibuka dan ditutup oleh JavaScript.
- `id` memberi identitas unik pada satu elemen. JavaScript dapat mencarinya dengan `#nama-id`.
- `class` mengelompokkan elemen untuk diberi tampilan CSS yang sama.
- `aria-label`, `aria-expanded`, dan `aria-controls` meningkatkan aksesibilitas bagi pengguna pembaca layar.
- `data-*` menyimpan data kecil untuk dibaca JavaScript melalui `element.dataset`.
- `hidden` menyembunyikan elemen; JavaScript mengubah nilai ini untuk pencarian dan keranjang kosong.
- `<img loading="lazy">` menunda pemuatan gambar sampai mendekati area tampilan.
- `target="_blank"` membuka WhatsApp di tab baru, sedangkan `rel="noopener noreferrer"` menjaga keamanan tab baru.

## Konsep CSS penting

- `:root` menyimpan variabel global seperti `--primary`, `--bg`, `--br`, dan `--text`.
- `var(--nama)` mengambil nilai dari variabel CSS agar warna dapat diganti dari satu tempat.
- `.kelas` memilih semua elemen dengan `class="kelas"`.
- `#id` memilih satu elemen dengan `id="id"`.
- `[data-product-card]` memilih elemen berdasarkan atribut.
- `:hover` mengatur tampilan saat kursor berada di atas elemen.
- `position`, `display`, `gap`, `padding`, `margin`, dan `border-radius` mengatur tata letak serta jarak.
- `@media` membuat aturan responsif untuk ukuran layar tertentu.
- Kelas `.is-open`, `.muncul`, `.is-disabled`, dan `.hidden` dipakai JavaScript untuk mengubah tampilan saat interaksi terjadi.
