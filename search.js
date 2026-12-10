/* Pencarian: cocokkan kata pada nama, merek, ukuran, dan keterangan kartu. */
(() => {
  const searchToggle = document.querySelector("#search-toggle");
  const searchPanel = document.querySelector("#search-panel");
  const searchInput = document.querySelector("#product-search");
  const clearSearch = document.querySelector("#clear-search");
  const cards = [...document.querySelectorAll("[data-product-card]")];
  const emptyMessage = document.querySelector("#search-empty");

  // Samakan huruf besar/kecil dan aksen agar pencarian lebih toleran.
  function normalize(value) {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("id-ID")
      .trim();
  }

  function filterCards() {
    const query = normalize(searchInput.value);
    let visibleCount = 0;

    for (const card of cards) {
      const content = normalize(`${card.dataset.search} ${card.textContent}`);
      card.hidden = query !== "" && !content.includes(query);
      if (!card.hidden) visibleCount += 1;
    }

    emptyMessage.hidden = visibleCount > 0;
  }

  function setSearchOpen(isOpen) {
    searchPanel.hidden = !isOpen;
    searchToggle.setAttribute("aria-expanded", String(isOpen));
    searchToggle.setAttribute("aria-label", isOpen ? "Tutup pencarian" : "Buka pencarian produk");
    if (isOpen) searchInput.focus();
  }

  searchToggle.addEventListener("click", () => setSearchOpen(searchPanel.hidden));
  searchInput.addEventListener("input", filterCards);

  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    filterCards();
    searchInput.focus();
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    searchInput.value = "";
    filterCards();
    setSearchOpen(false);
    searchToggle.focus();
  });
})();

