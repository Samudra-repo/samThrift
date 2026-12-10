/* Detail produk: isi dialog dari products.js, tanpa menyimpan data duplikat di HTML. */
(() => {
  const shop = window.SamThrift;
  const dialog = document.querySelector("#product-dialog");
  let selectedProductId = null;

  function openProduct(productId) {
    const product = shop.products[productId];
    if (!product) return;

    selectedProductId = productId;
    document.querySelector("#dialog-title").textContent = product.name;
    document.querySelector("#dialog-image").src = product.image;
    document.querySelector("#dialog-image").alt = product.name;
    document.querySelector("#dialog-description").textContent = product.description;
    document.querySelector("#dialog-brand").textContent = product.brand;
    document.querySelector("#dialog-size").textContent = product.size;
    document.querySelector("#dialog-condition").textContent = product.condition;
    document.querySelector("#dialog-price").textContent = shop.formatPrice(product.price);
    document.querySelector("#product-feedback").textContent = "";
    document.querySelector("#direct-buy-link").href = shop.whatsappUrl(
      `Halo samThrift, saya ingin membeli ${product.name} (${product.brand}, ukuran ${product.size}) dengan harga ${shop.formatPrice(product.price)}. Apakah masih tersedia?`,
    );
    dialog.showModal();
  }

  // Klik area detail membuka dialog; tombol tambah tetap terpisah agar tidak bertabrakan.
  document.querySelectorAll("[data-product]").forEach((button) => {
    button.addEventListener("click", () => openProduct(button.dataset.product));
  });

  document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
    button.addEventListener("click", () => {
      shop.addToCart(button.dataset.addToCart);
      button.textContent = "Ditambahkan";
      window.setTimeout(() => {
        button.textContent = "Tambah ke keranjang";
      }, 1100);
    });
  });

  document.querySelector("#dialog-add-to-cart").addEventListener("click", () => {
    if (!selectedProductId) return;
    shop.addToCart(selectedProductId);
    document.querySelector("#product-feedback").textContent = "Produk berhasil ditambahkan ke keranjang.";
  });

  dialog.querySelector("[data-close-dialog]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
