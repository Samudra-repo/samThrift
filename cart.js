/* Keranjang: simpan item, gambar ulang daftarnya, dan siapkan checkout WA. */
(() => {
  const shop = window.SamThrift;
  const products = shop.products;
  const cartDialog = document.querySelector("#cart-dialog");
  const cartList = document.querySelector("#cart-items");
  const checkoutLink = document.querySelector("#checkout-link");
  let cart = loadCart();

  // localStorage menjaga isi keranjang tetap ada setelah halaman dimuat ulang.
  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(shop.cartStorageKey) || "{}");
      return Object.fromEntries(
        Object.entries(saved).filter(
          ([id, quantity]) => products[id] && Number.isInteger(quantity) && quantity > 0,
        ),
      );
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(shop.cartStorageKey, JSON.stringify(cart));
    } catch {
      // Interaksi tetap bisa dipakai sementara meski penyimpanan browser dimatikan.
    }
  }

  function checkoutMessage() {
    const lines = Object.entries(cart).map(([id, quantity]) => {
      const product = products[id];
      return `- ${product.name} (${product.brand}, ukuran ${product.size}) x${quantity} — ${shop.formatPrice(product.price * quantity)}`;
    });
    const total = Object.entries(cart).reduce(
      (sum, [id, quantity]) => sum + products[id].price * quantity,
      0,
    );

    return `Halo samThrift, saya ingin checkout:\n${lines.join("\n")}\n\nTotal: ${shop.formatPrice(total)}`;
  }

  function makeQuantityButton(label, action, productId, accessibleLabel) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = action === "remove" ? "remove-item" : "quantity-button";
    button.textContent = label;
    button.dataset.cartAction = action;
    button.dataset.productId = productId;
    button.setAttribute("aria-label", accessibleLabel);
    return button;
  }

  // Satu fungsi render menjaga badge, daftar, total, dan link checkout tetap sinkron.
  function renderCart() {
    const items = Object.entries(cart);
    const quantity = items.reduce((sum, [, count]) => sum + count, 0);
    const total = items.reduce((sum, [id, count]) => sum + products[id].price * count, 0);
    const badge = document.querySelector("#cart-count");

    badge.textContent = String(quantity);
    badge.hidden = quantity === 0;
    document.querySelector("#cart-toggle").setAttribute("aria-label", `Keranjang, ${quantity} barang`);
    document.querySelector("#cart-empty").hidden = items.length > 0;
    document.querySelector("#cart-total").textContent = shop.formatPrice(total);
    cartList.replaceChildren();

    for (const [id, count] of items) {
      const product = products[id];
      const item = document.createElement("li");
      item.className = "cart-item";

      const image = document.createElement("img");
      image.src = product.image;
      image.alt = "";
      image.className = "cart-item-image";

      const details = document.createElement("div");
      details.className = "cart-item-details";
      const name = document.createElement("strong");
      name.textContent = product.name;
      const price = document.createElement("span");
      price.textContent = `${shop.formatPrice(product.price)} / item`;
      details.append(name, price);

      const controls = document.createElement("div");
      controls.className = "cart-item-controls";
      controls.append(
        makeQuantityButton("−", "decrease", id, `Kurangi ${product.name}`),
      );
      const countLabel = document.createElement("span");
      countLabel.className = "cart-quantity";
      countLabel.textContent = String(count);
      controls.append(
        countLabel,
        makeQuantityButton("+", "increase", id, `Tambah ${product.name}`),
        makeQuantityButton("Hapus", "remove", id, `Hapus ${product.name}`),
      );

      item.append(image, details, controls);
      cartList.append(item);
    }

    checkoutLink.setAttribute("aria-disabled", String(quantity === 0));
    checkoutLink.classList.toggle("is-disabled", quantity === 0);
    checkoutLink.href = quantity > 0 ? shop.whatsappUrl(checkoutMessage()) : "#";
  }

  // Dipakai tombol pada kartu dan dialog detail produk.
  shop.addToCart = (productId) => {
    if (!products[productId]) return;
    cart[productId] = (cart[productId] || 0) + 1;
    saveCart();
    renderCart();
  };

  document.querySelector("#cart-toggle").addEventListener("click", () => cartDialog.showModal());

  cartDialog.querySelector("[data-close-dialog]").addEventListener("click", () => cartDialog.close());
  cartDialog.addEventListener("click", (event) => {
    if (event.target === cartDialog) cartDialog.close();
  });

  // Event delegation: tombol item dibuat ulang setiap kali render, jadi cukup satu listener.
  cartList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;

    const { productId, cartAction } = button.dataset;
    if (cartAction === "remove") delete cart[productId];
    if (cartAction === "increase") cart[productId] += 1;
    if (cartAction === "decrease") cart[productId] -= 1;
    if (cart[productId] <= 0) delete cart[productId];

    saveCart();
    renderCart();
  });

  checkoutLink.addEventListener("click", (event) => {
    if (checkoutLink.getAttribute("aria-disabled") === "true") event.preventDefault();
  });

  renderCart();
})();
