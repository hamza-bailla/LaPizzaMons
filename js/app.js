/* =========================================================
   La Pizza Mons — Logique de l'application
   Panier + quantités + commande + avis (localStorage)
   ========================================================= */

(function () {
  "use strict";

  const LS_CART = "lpm_cart";
  const LS_REVIEWS = "lpm_reviews";

  const euro = (n) =>
    n.toLocaleString("fr-BE", { style: "currency", currency: "EUR" });

  /* ---------- État ---------- */
  let cart = loadJSON(LS_CART, {}); // { id: qty }
  let activeCat = "Tous";
  let starValue = 0;

  /* ---------- Helpers stockage ---------- */
  function loadJSON(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v ?? fallback;
    } catch {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  const productById = (id) => MENU.find((p) => p.id === id);

  /* =======================================================
     MENU
     ======================================================= */
  const filtersEl = document.getElementById("filters");
  const gridEl = document.getElementById("menuGrid");

  function renderFilters() {
    const cats = ["Tous", ...CATEGORIES];
    filtersEl.innerHTML = cats
      .map(
        (c) =>
          `<button class="filter-btn ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`
      )
      .join("");
  }

  function renderMenu() {
    const items =
      activeCat === "Tous" ? MENU : MENU.filter((p) => p.cat === activeCat);

    gridEl.innerHTML = items
      .map(
        (p) => `
      <article class="card">
        <div class="card__imgwrap">
          <img class="card__img" src="${p.img}" alt="${p.name}" loading="lazy" />
          <span class="card__tag">${p.cat}</span>
        </div>
        <div class="card__body">
          <h3 class="card__title">${p.name}</h3>
          <p class="card__desc">${p.desc}</p>
          <div class="card__row">
            <div class="card__price">${euro(p.price)}</div>
            <div class="qty" data-id="${p.id}">
              <button type="button" class="qty-minus" aria-label="Moins">−</button>
              <input type="number" class="qty-input" value="1" min="1" max="50" aria-label="Quantité" />
              <button type="button" class="qty-plus" aria-label="Plus">+</button>
            </div>
          </div>
          <button class="card__add" data-add="${p.id}">
            Ajouter au panier
          </button>
        </div>
      </article>`
      )
      .join("");
  }

  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeCat = btn.dataset.cat;
    renderFilters();
    renderMenu();
  });

  gridEl.addEventListener("click", (e) => {
    const wrap = e.target.closest(".qty");
    if (wrap) {
      const input = wrap.querySelector(".qty-input");
      let v = parseInt(input.value, 10) || 1;
      if (e.target.classList.contains("qty-plus")) v++;
      if (e.target.classList.contains("qty-minus")) v = Math.max(1, v - 1);
      input.value = v;
    }
    const addId = e.target.closest("[data-add]");
    if (addId) {
      const id = addId.dataset.add;
      const input = gridEl.querySelector(`.qty[data-id="${id}"] .qty-input`);
      const qty = Math.max(1, parseInt(input.value, 10) || 1);
      addToCart(id, qty);
      input.value = 1;
    }
  });

  /* =======================================================
     PANIER
     ======================================================= */
  const cartEl = document.getElementById("cart");
  const cartBody = document.getElementById("cartBody");
  const cartCount = document.getElementById("cartCount");
  const cartTotalEl = document.getElementById("cartTotal");
  const overlay = document.getElementById("cartOverlay");

  function cartItemsCount() {
    return Object.values(cart).reduce((a, b) => a + b, 0);
  }
  function cartTotal() {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const p = productById(id);
      return p ? sum + p.price * qty : sum;
    }, 0);
  }

  function addToCart(id, qty) {
    cart[id] = (cart[id] || 0) + qty;
    saveJSON(LS_CART, cart);
    renderCart();
    const p = productById(id);
    showToast(`${qty} × ${p.name} ajouté au panier`);
    bumpCartBtn();
  }

  function setQty(id, qty) {
    if (qty <= 0) delete cart[id];
    else cart[id] = qty;
    saveJSON(LS_CART, cart);
    renderCart();
  }

  function renderCart() {
    const ids = Object.keys(cart);
    cartEl.classList.toggle("is-empty", ids.length === 0);
    cartCount.textContent = cartItemsCount();

    cartBody.innerHTML = ids
      .map((id) => {
        const p = productById(id);
        if (!p) return "";
        const qty = cart[id];
        return `
        <div class="cart-line">
          <img class="cart-line__img" src="${p.img}" alt="${p.name}" />
          <div>
            <div class="cart-line__name">${p.name}</div>
            <div class="cart-line__price">${euro(p.price)}</div>
            <div class="cart-line__qty" data-id="${id}">
              <button class="cl-minus" aria-label="Moins">−</button>
              <span>${qty}</span>
              <button class="cl-plus" aria-label="Plus">+</button>
            </div>
            <button class="cart-line__rm" data-rm="${id}">Retirer</button>
          </div>
          <div class="cart-line__sub">${euro(p.price * qty)}</div>
        </div>`;
      })
      .join("");

    cartTotalEl.textContent = euro(cartTotal());
  }

  cartBody.addEventListener("click", (e) => {
    const qWrap = e.target.closest(".cart-line__qty");
    if (qWrap) {
      const id = qWrap.dataset.id;
      if (e.target.classList.contains("cl-plus")) setQty(id, cart[id] + 1);
      if (e.target.classList.contains("cl-minus")) setQty(id, cart[id] - 1);
    }
    const rm = e.target.closest("[data-rm]");
    if (rm) setQty(rm.dataset.rm, 0);
  });

  /* Ouverture / fermeture du panier */
  function openCart() {
    cartEl.classList.add("open");
    overlay.classList.add("open");
  }
  function closeCart() {
    cartEl.classList.remove("open");
    overlay.classList.remove("open");
  }
  document.getElementById("openCart").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.getElementById("emptyShop").addEventListener("click", () => {
    closeCart();
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  });

  const cartBtnEl = document.getElementById("openCart");
  function bumpCartBtn() {
    cartBtnEl.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }],
      { duration: 300 }
    );
  }

  /* =======================================================
     COMMANDE (MODAL)
     ======================================================= */
  const orderModal = document.getElementById("orderModal");
  let orderForm = document.getElementById("orderForm");
  let orderSummary = document.getElementById("orderSummary");
  let addrField = document.getElementById("addrField");
  // Sauvegarde du HTML d'origine du modal pour le restaurer après succès
  const orderModalHTML = orderModal.querySelector(".modal__box").innerHTML;

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (Object.keys(cart).length === 0) return;
    buildOrderSummary();
    closeCart();
    orderModal.classList.add("open");
  });
  document.getElementById("closeOrder").addEventListener("click", () => {
    orderModal.classList.remove("open");
    resetOrderModal();
  });
  orderModal.addEventListener("click", (e) => {
    if (e.target === orderModal) {
      orderModal.classList.remove("open");
      resetOrderModal();
    }
  });

  /* Affiche/masque l'adresse selon le mode */
  orderModal.addEventListener("change", (e) => {
    if (e.target.name === "mode") {
      const livraison =
        orderModal.querySelector('input[name="mode"]:checked').value === "Livraison";
      const af = document.getElementById("addrField");
      if (af) af.style.display = livraison ? "" : "none";
      const addr = document.getElementById("ocAddr");
      if (addr) addr.required = livraison;
    }
  });

  function buildOrderSummary() {
    const summaryEl = document.getElementById("orderSummary");
    const lines = Object.entries(cart)
      .map(([id, qty]) => {
        const p = productById(id);
        return `<div class="os-line"><span>${qty} × ${p.name}</span><span>${euro(p.price * qty)}</span></div>`;
      })
      .join("");
    summaryEl.innerHTML =
      lines + `<div class="os-total"><span>Total</span><span>${euro(cartTotal())}</span></div>`;
  }

  /* Soumission gérée par délégation pour survivre à la restauration du modal */
  orderModal.addEventListener("submit", (e) => {
    if (e.target.id !== "orderForm") return;
    e.preventDefault();
    const form = e.target;
    const data = {
      name: document.getElementById("ocName").value.trim(),
      phone: document.getElementById("ocPhone").value.trim(),
      mode: form.querySelector('input[name="mode"]:checked').value,
      total: cartTotal(),
    };
    // Succès simulé (site vitrine — pas de backend)
    const box = orderModal.querySelector(".modal__box");
    box.innerHTML = `
      <div class="order-success">
        <div class="check">✅</div>
        <h3>Merci ${escapeHTML(data.name.split(" ")[0] || "")} !</h3>
        <p>Votre commande de <strong>${euro(data.total)}</strong> a bien été enregistrée.</p>
        <p>Mode : <strong>${data.mode}</strong>. Nous vous appelons au ${escapeHTML(data.phone)} pour la confirmation.</p>
        <br/>
        <button class="btn btn--primary" id="okOrder">Parfait</button>
      </div>`;
    // Vider le panier
    cart = {};
    saveJSON(LS_CART, cart);
    renderCart();
    box.querySelector("#okOrder").addEventListener("click", () => {
      orderModal.classList.remove("open");
      resetOrderModal();
    });
  });

  function resetOrderModal() {
    // Restaure le formulaire d'origine s'il a été remplacé par l'écran de succès
    const box = orderModal.querySelector(".modal__box");
    if (!box.querySelector("#orderForm")) {
      box.innerHTML = orderModalHTML;
    }
  }

  /* =======================================================
     AVIS
     ======================================================= */
  const reviewsGrid = document.getElementById("reviewsGrid");
  const reviewsSummary = document.getElementById("reviewsSummary");
  const reviewForm = document.getElementById("reviewForm");
  const starsInput = document.getElementById("starsInput");

  function allReviews() {
    const custom = loadJSON(LS_REVIEWS, []);
    return [...custom, ...DEFAULT_REVIEWS];
  }

  function starsHTML(rating) {
    let s = "";
    for (let i = 1; i <= 5; i++)
      s += `<span class="${i <= rating ? "" : "off"}">★</span>`;
    return s;
  }

  function renderReviews() {
    const reviews = allReviews();
    const avg =
      reviews.reduce((a, r) => a + r.rating, 0) / (reviews.length || 1);
    reviewsSummary.innerHTML = `Note moyenne <strong>${avg.toFixed(1)}/5</strong> sur ${reviews.length} avis`;

    reviewsGrid.innerHTML = reviews
      .map(
        (r) => `
      <div class="review">
        <div class="review__top">
          <span class="review__name">${escapeHTML(r.name)}</span>
          <span class="review__stars">${starsHTML(r.rating)}</span>
        </div>
        <p class="review__text">${escapeHTML(r.text)}</p>
        <span class="review__date">${formatDate(r.date)}</span>
      </div>`
      )
      .join("");
  }

  /* Étoiles cliquables */
  starsInput.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-val]");
    if (!btn) return;
    starValue = parseInt(btn.dataset.val, 10);
    paintStars(starValue);
  });
  starsInput.addEventListener("mouseover", (e) => {
    const btn = e.target.closest("button[data-val]");
    if (btn) paintStars(parseInt(btn.dataset.val, 10));
  });
  starsInput.addEventListener("mouseleave", () => paintStars(starValue));

  function paintStars(val) {
    [...starsInput.children].forEach((b) => {
      b.classList.toggle("on", parseInt(b.dataset.val, 10) <= val);
    });
  }

  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rvName").value.trim();
    const text = document.getElementById("rvText").value.trim();
    if (!name || !text) return;
    if (starValue === 0) {
      showToast("Merci de choisir une note ⭐");
      return;
    }
    const review = {
      name,
      text,
      rating: starValue,
      date: new Date().toISOString().slice(0, 10),
    };
    const custom = loadJSON(LS_REVIEWS, []);
    custom.unshift(review);
    saveJSON(LS_REVIEWS, custom);
    renderReviews();
    reviewForm.reset();
    starValue = 0;
    paintStars(0);
    showToast("Merci pour votre avis ! 🍕");
    reviewsGrid.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* =======================================================
     UTILITAIRES
     ======================================================= */
  function escapeHTML(str) {
    const d = document.createElement("div");
    d.textContent = str;
    return d.innerHTML;
  }
  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString("fr-BE", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return iso;
    }
  }

  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* Menu mobile */
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  burger.addEventListener("click", () => nav.classList.toggle("open"));
  nav.addEventListener("click", (e) => {
    if (e.target.closest(".nav__link")) nav.classList.remove("open");
  });

  /* =======================================================
     INIT
     ======================================================= */
  document.getElementById("year").textContent = new Date().getFullYear();
  renderFilters();
  renderMenu();
  renderCart();
  renderReviews();
})();
