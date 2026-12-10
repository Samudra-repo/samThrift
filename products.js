/* Data bersama dipisah dari tampilan agar harga dan detail cukup diubah sekali. */
(() => {
  const shop = (window.SamThrift = window.SamThrift || {});

  shop.products = Object.freeze({
    baju: {
      id: "baju",
      name: "Baju Tempur",
      brand: "Uniqlo",
      size: "L",
      condition: "Tanpa noda",
      price: 70000,
      image: "img/baju.jpg",
      description: "Kaos putih polos Uniqlo. Ukuran L, kondisi tanpa noda.",
    },
    jeans: {
      id: "jeans",
      name: "Celana Jeans",
      brand: "Levi's",
      size: "M",
      condition: "Tanpa noda",
      price: 90000,
      image: "img/celana.jpg",
      description: "Celana jeans Levi's. Ukuran M, kondisi tanpa noda.",
    },
  });

  shop.whatsappNumber = "6289662920080";
  shop.cartStorageKey = "samThriftCart";

  // Format harga mengikuti pemisah ribuan Indonesia.
  shop.formatPrice = (amount) => `Rp ${new Intl.NumberFormat("id-ID").format(amount)}`;

  // WhatsApp hanya dibuka dengan draf; pembeli tetap menekan tombol kirim sendiri.
  shop.whatsappUrl = (message) =>
    `https://wa.me/${shop.whatsappNumber}?text=${encodeURIComponent(message)}`;
})();
