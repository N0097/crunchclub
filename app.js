/* Crunch Club storefront — shared logic for every page */
(function () {
  var C = window.CATALOG;
  var CART_KEY = "crunchclub_cart_v1";
  var memoryCart = [];

  // ---------- helpers ----------
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $all(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function rupees(n) { return "₹" + Number(n).toLocaleString("en-IN"); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function product(id) { return C.products.find(function (p) { return p.id === id; }); }
  function sizeLabel(id) { var s = C.sizes.find(function (x) { return x.id === id; }); return s ? s.label : id; }
  function minPrice(p) { return Math.min.apply(null, Object.keys(p.prices).map(function (k) { return p.prices[k]; })); }

  // Illustrated tub (placeholder until real product photos arrive)
  function tub(p, opts) {
    var a = p.colors[0];
    var name = esc(p.name.toUpperCase());
    var fs = name.length > 14 ? 12 : name.length > 9 ? 14 : 16;
    var uid = p.id + (opts && opts.uid ? opts.uid : "");
    return (
      '<div class="tub-wrap"><svg viewBox="0 0 200 220" role="img" aria-label="' + esc(p.name) + ' popcorn tub">' +
      '<defs><clipPath id="c-' + uid + '"><path d="M30 80 L170 80 L152 210 L48 210 Z"/></clipPath></defs>' +
      '<g fill="#fbf1da" stroke="#c9a24a" stroke-width="3">' +
      '<circle cx="52" cy="70" r="20"/><circle cx="82" cy="52" r="23"/><circle cx="116" cy="50" r="24"/>' +
      '<circle cx="148" cy="68" r="21"/><circle cx="100" cy="72" r="20" fill="#f0dcaa"/><circle cx="66" cy="44" r="15"/><circle cx="134" cy="38" r="15"/>' +
      '</g>' +
      '<g fill="' + a + '" opacity=".6"><circle cx="86" cy="48" r="5"/><circle cx="120" cy="58" r="4"/><circle cx="56" cy="66" r="4"/><circle cx="146" cy="62" r="5"/></g>' +
      '<path d="M30 80 L170 80 L152 210 L48 210 Z" fill="#fbf1da" stroke="#c9a24a" stroke-width="3" stroke-linejoin="round"/>' +
      '<g clip-path="url(#c-' + uid + ')" fill="#8b1a2e">' +
      '<rect x="52" y="80" width="22" height="140"/><rect x="126" y="80" width="22" height="140"/></g>' +
      '<rect x="40" y="120" width="120" height="58" rx="8" fill="#fffaf0" stroke="#c9a24a" stroke-width="2.5"/>' +
      '<text x="100" y="140" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-weight="700" font-size="12" letter-spacing="2" fill="#8b1a2e">CRUNCH CLUB</text>' +
      '<text x="100" y="162" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="' + fs + '" fill="#3a0a14"' + (name.length > 9 ? ' textLength="100" lengthAdjust="spacingAndGlyphs"' : '') + '>' + name + '</text>' +
      '<rect x="22" y="68" width="156" height="16" rx="4" fill="' + a + '" stroke="#c9a24a" stroke-width="2.5"/>' +
      '</svg></div>'
    );
  }

  // Crunch Club badge logo (vector version of the team logo). full=false gives the small mark without ring text.
  function logo(full, uid) {
    uid = uid || "lg";
    var bucket =
      '<g fill="#f0dcaa" stroke="#c9a24a" stroke-width="3"><circle cx="200" cy="146" r="18"/><circle cx="176" cy="158" r="15"/><circle cx="224" cy="158" r="15"/>' +
      '<circle cx="200" cy="166" r="17" fill="#fbf1da"/><circle cx="160" cy="176" r="13"/><circle cx="240" cy="176" r="13"/></g>' +
      '<rect x="146" y="186" width="108" height="16" rx="3" fill="#fbf1da" stroke="#c9a24a" stroke-width="3"/>' +
      '<path d="M152 202 L248 202 L238 290 L162 290 Z" fill="#fbf1da" stroke="#c9a24a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M174 202 L192 202 L191 290 L178 290 Z M208 202 L226 202 L222 290 L209 290 Z" fill="#8b1a2e"/>';
    var star = function (x, y, r) {
      return '<path fill="#c9a24a" d="M' + x + ' ' + (y - r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z"/>';
    };
    if (!full) {
      return '<svg viewBox="70 70 260 260" aria-hidden="true"><circle cx="200" cy="200" r="126" fill="#560f1e" stroke="#c9a24a" stroke-width="6"/>' + bucket + '</svg>';
    }
    return '<svg viewBox="0 0 400 400" role="img" aria-label="Crunch Club — Gourmet Popcorn">' +
      '<defs><path id="top-' + uid + '" d="M52 200 A148 148 0 0 1 348 200"/><path id="bot-' + uid + '" d="M30 200 A170 170 0 0 0 370 200"/></defs>' +
      '<circle cx="200" cy="200" r="198" fill="#fbf1da"/>' +
      '<circle cx="200" cy="200" r="186" fill="none" stroke="#c9a24a" stroke-width="3"/>' +
      '<circle cx="200" cy="200" r="126" fill="#560f1e" stroke="#c9a24a" stroke-width="3"/>' +
      '<text font-family="Cormorant Garamond, Georgia, serif" font-weight="600" font-size="36" letter-spacing="9" fill="#8b1a2e"><textPath href="#top-' + uid + '" startOffset="50%" text-anchor="middle">CRUNCH CLUB</textPath></text>' +
      '<text font-family="Cormorant Garamond, Georgia, serif" font-weight="600" font-size="25" letter-spacing="6" fill="#8b1a2e"><textPath href="#bot-' + uid + '" startOffset="50%" text-anchor="middle">GOURMET POPCORN</textPath></text>' +
      '<rect x="36" y="192" width="14" height="14" fill="#c9a24a" transform="rotate(45 43 199)"/><rect x="350" y="192" width="14" height="14" fill="#c9a24a" transform="rotate(45 357 199)"/>' +
      star(150, 150, 11) + star(258, 140, 12) + bucket + '</svg>';
  }
  function bg(p) { return "background: radial-gradient(circle at 50% 45%, " + p.colors[0] + "40, " + p.colors[0] + "14 70%), #fbf1da;"; }

  // ---------- cart storage ----------
  function loadCart() {
    try {
      var raw = window.localStorage.getItem(CART_KEY);
      var items = raw ? JSON.parse(raw) : [];
      return items.filter(function (i) { var p = product(i.id); return p && p.prices[i.size] && i.qty > 0; });
    } catch (e) { return memoryCart; }
  }
  function saveCart(items) {
    memoryCart = items;
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {}
    renderCart();
  }
  function addToCart(id, size, qty) {
    var items = loadCart();
    var hit = items.find(function (i) { return i.id === id && i.size === size; });
    if (hit) hit.qty = Math.min(20, hit.qty + qty); else items.push({ id: id, size: size, qty: qty });
    saveCart(items);
    toast(product(id).name + " added to cart");
    openCart();
  }
  function setQty(id, size, qty) {
    var items = loadCart().map(function (i) {
      if (i.id === id && i.size === size) i.qty = Math.max(0, Math.min(20, qty));
      return i;
    }).filter(function (i) { return i.qty > 0; });
    saveCart(items);
  }
  function subtotal(items) {
    return items.reduce(function (s, i) { return s + product(i.id).prices[i.size] * i.qty; }, 0);
  }
  function count(items) { return items.reduce(function (s, i) { return s + i.qty; }, 0); }
  function shippingFor(method, sub) {
    var d = C.delivery[method];
    if (!d) return 0;
    if (d.freeAbove && sub >= d.freeAbove) return 0;
    return d.fee;
  }

  // ---------- layout (header, footer, drawer) ----------
  function renderChrome() {
    var india = C.delivery.india;
    var header = $("#site-header");
    if (header) {
      header.outerHTML =
        '<div class="announce">🍿 Free delivery on campus · Free shipping across India above ' + rupees(india.freeAbove) + '</div>' +
        '<header class="site-header"><div class="wrap">' +
        '<a class="logo" href="/"><span class="logo-mark">' + logo(false) + '</span>Crunch Club</a>' +
        '<nav class="nav"><a href="/#shop">Shop</a><a href="/#campus">Campus Drop</a><a href="/about.html">About</a><a href="/contact.html">Contact</a></nav>' +
        '<button class="cart-btn" data-open-cart aria-label="Open cart">Cart <span class="cart-count" id="cart-count">0</span></button>' +
        '</div></header>';
    }
    var footer = $("#site-footer");
    if (footer) {
      footer.outerHTML =
        '<footer class="site-footer"><div class="wrap">' +
        '<div class="footer-grid">' +
        '<div><a class="footer-logo" href="/">' + logo(true, "ft") + '</a>' +
        '<p style="max-width:340px;opacity:.8;margin:0">Gourmet popcorn in flavours you can actually hear. A student-run brand from Masters\' Union, Gurugram.</p></div>' +
        '<div><h4>Shop</h4><ul><li><a href="/#shop">All flavours</a></li><li><a href="/#campus">Campus Drop</a></li><li><a href="/about.html">Our story</a></li><li><a href="/contact.html">Contact us</a></li></ul></div>' +
        '<div><h4>Policies</h4><ul><li><a href="/shipping.html">Shipping policy</a></li><li><a href="/refund.html">Refund &amp; cancellation</a></li><li><a href="/terms.html">Terms &amp; conditions</a></li><li><a href="/privacy.html">Privacy policy</a></li></ul></div>' +
        '</div>' +
        '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' Crunch Club. All rights reserved.</span><span>Secure payments by Razorpay · Cash on Delivery available</span></div>' +
        '</div></footer>';
    }
    var shell = document.createElement("div");
    shell.innerHTML =
      '<div class="overlay" id="overlay"></div>' +
      '<aside class="drawer" id="drawer" aria-label="Your cart">' +
      '<div class="drawer-head"><h3>Your cart</h3><button class="icon-btn" id="close-cart" aria-label="Close cart">×</button></div>' +
      '<div class="drawer-items" id="drawer-items"></div>' +
      '<div class="drawer-foot" id="drawer-foot"></div></aside>' +
      '<div class="toast" id="toast"></div>';
    document.body.appendChild(shell);
    $("#overlay").addEventListener("click", closeCart);
    $("#close-cart").addEventListener("click", closeCart);
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-open-cart]")) { e.preventDefault(); openCart(); }
    });
  }
  function openCart() { $("#drawer").classList.add("open"); $("#overlay").classList.add("open"); }
  function closeCart() { $("#drawer").classList.remove("open"); $("#overlay").classList.remove("open"); }
  var toastTimer;
  function toast(msg) {
    var t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }

  function lineHTML(i, editable) {
    var p = product(i.id);
    return '<div class="line">' +
      '<a class="line-thumb" href="/product.html?id=' + p.id + '" style="' + bg(p) + '">' + tub(p, { uid: "-l-" + i.size + (editable ? "e" : "s") }) + '</a>' +
      '<div><h4>' + esc(p.name) + '</h4><div class="meta">' + esc(sizeLabel(i.size)) + (editable ? "" : " · Qty " + i.qty) + '</div>' +
      (editable
        ? '<div><span class="qty"><button data-dec="' + p.id + '|' + i.size + '" aria-label="Decrease">−</button><span>' + i.qty + '</span><button data-inc="' + p.id + '|' + i.size + '" aria-label="Increase">+</button></span>' +
          '<button class="remove" data-remove="' + p.id + '|' + i.size + '">Remove</button></div>'
        : "") +
      '</div><div class="line-price">' + rupees(p.prices[i.size] * i.qty) + '</div></div>';
  }

  function renderCart() {
    var items = loadCart();
    var c = $("#cart-count"); if (c) c.textContent = count(items);
    var box = $("#drawer-items"), foot = $("#drawer-foot");
    if (!box) return;
    if (!items.length) {
      box.innerHTML = '<div class="empty"><div class="big">🍿</div><p>Your cart is empty.<br>Go grab a tub.</p></div>';
      foot.innerHTML = '<a class="btn btn-yellow btn-block" href="/#shop" id="keep-shopping">Shop flavours</a>';
      $("#keep-shopping").addEventListener("click", closeCart);
    } else {
      box.innerHTML = items.map(function (i) { return lineHTML(i, true); }).join("");
      var sub = subtotal(items);
      var india = C.delivery.india;
      var left = india.freeAbove - sub;
      foot.innerHTML =
        '<div class="row total"><span>Subtotal</span><span>' + rupees(sub) + '</span></div>' +
        '<p class="muted" style="margin:0 0 14px">' + (left > 0 ? "Add " + rupees(left) + " more for free shipping across India. " : "You've unlocked free shipping! ") + 'Campus delivery is always free.</p>' +
        '<a class="btn btn-primary btn-block" href="/checkout.html">Checkout</a>';
    }
    if (typeof onCartChange === "function") onCartChange();
  }
  var onCartChange = null;

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-inc],[data-dec],[data-remove],[data-add]");
    if (!t) return;
    if (t.dataset.add) { addToCart(t.dataset.add, t.dataset.size, 1); return; }
    var key = (t.dataset.inc || t.dataset.dec || t.dataset.remove).split("|");
    var cur = loadCart().find(function (i) { return i.id === key[0] && i.size === key[1]; });
    if (!cur) return;
    if (t.dataset.inc) setQty(key[0], key[1], cur.qty + 1);
    else if (t.dataset.dec) setQty(key[0], key[1], cur.qty - 1);
    else setQty(key[0], key[1], 0);
  });

  // ---------- home page ----------
  function renderHome() {
    var grid = $("#product-grid");
    if (!grid) return;
    var first = C.sizes[0].id;
    grid.innerHTML = C.products.map(function (p) {
      return '<article class="card">' +
        '<a class="card-media" href="/product.html?id=' + p.id + '" style="' + bg(p) + '">' +
        (p.tags && p.tags[0] ? '<span class="tag">' + esc(p.tags[0]) + '</span>' : "") + tub(p, { uid: "-g" }) + '</a>' +
        '<div class="card-body"><h3><a href="/product.html?id=' + p.id + '">' + esc(p.name) + '</a></h3>' +
        '<p class="tagline">' + esc(p.tagline) + '</p>' +
        '<div class="card-foot"><span class="price"><small>from </small>' + rupees(minPrice(p)) + '</span>' +
        '<button class="add-btn" data-add="' + p.id + '" data-size="' + first + '">Add +</button></div></div></article>';
    }).join("");

    var heroA = $("#hero-logo");
    if (heroA) heroA.innerHTML = logo(true, "hero");
    var mq = $("#marquee");
    if (mq) {
      var names = C.products.map(function (p) { return "<span>" + esc(p.name) + "</span>"; }).join("");
      mq.innerHTML = names + names + names + names;
    }
    $all("[data-free-above]").forEach(function (el) { el.textContent = rupees(C.delivery.india.freeAbove); });
  }

  // ---------- product page ----------
  function renderProduct() {
    var root = $("#pdp");
    if (!root) return;
    var id = new URLSearchParams(location.search).get("id");
    var p = product(id);
    if (!p) {
      root.innerHTML = '<div class="page"><h1>Flavour not found</h1><p>That tub has left the building. <a href="/#shop">See all flavours</a>.</p></div>';
      return;
    }
    document.title = p.name + " Popcorn · Crunch Club";
    var size = C.sizes.find(function (s) { return p.prices[s.id]; }).id;
    var qty = 1;
    function draw() {
      root.innerHTML =
        '<div class="crumbs"><a href="/">Home</a> / <a href="/#shop">Shop</a> / ' + esc(p.name) + '</div>' +
        '<div class="pdp">' +
        '<div class="pdp-media" style="' + bg(p) + '">' + tub(p, { uid: "-p" }) + '</div>' +
        '<div>' +
        (p.tags || []).map(function (t) { return '<span class="tag" style="position:static;display:inline-block;margin-right:6px">' + esc(t) + '</span>'; }).join("") +
        '<h1>' + esc(p.name) + '</h1><p class="tagline">' + esc(p.tagline) + '</p>' +
        '<p class="price-big">' + rupees(p.prices[size]) + '</p><p class="tax-note">Inclusive of all taxes. Shipping calculated at checkout.</p>' +
        '<p class="opt-label">Pack size</p><div class="sizes">' +
        C.sizes.filter(function (s) { return p.prices[s.id]; }).map(function (s) {
          return '<button class="size' + (s.id === size ? " active" : "") + '" data-size-pick="' + s.id + '">' + esc(s.label) + '<small>' + rupees(p.prices[s.id]) + '</small></button>';
        }).join("") + '</div>' +
        '<div class="buy-row"><span class="qty"><button id="q-dec" aria-label="Decrease">−</button><span>' + qty + '</span><button id="q-inc" aria-label="Increase">+</button></span>' +
        '<button class="btn btn-primary" id="add-main">Add to cart · ' + rupees(p.prices[size] * qty) + '</button></div>' +
        '<div class="info-box"><b>🛵 Delivery &amp; payment</b><ul>' +
        '<li>Free delivery to Masters\' Union hostels &amp; campus</li>' +
        '<li>Ships across India · free above ' + rupees(C.delivery.india.freeAbove) + '</li>' +
        '<li>Pay by UPI, card or netbanking (Razorpay)' + (C.codEnabled ? ", or Cash on Delivery" : "") + '</li></ul></div>' +
        '<p class="pdp-desc">' + esc(p.description) + '</p>' +
        '<div class="info-box"><b>Good to know</b><ul><li>Best before: 60 days from packing (store sealed, away from moisture)</li><li>Made in small batches, packed in an air-tight tub</li><li>Questions? <a href="/contact.html">Message us</a></li></ul></div>' +
        '</div></div>';
      $all("[data-size-pick]").forEach(function (b) { b.addEventListener("click", function () { size = b.dataset.sizePick; draw(); }); });
      $("#q-dec").addEventListener("click", function () { qty = Math.max(1, qty - 1); draw(); });
      $("#q-inc").addEventListener("click", function () { qty = Math.min(20, qty + 1); draw(); });
      $("#add-main").addEventListener("click", function () { addToCart(p.id, size, qty); });
    }
    draw();
  }

  // ---------- checkout ----------
  function renderCheckout() {
    var form = $("#checkout-form");
    if (!form) return;
    var config = { razorpayEnabled: false };
    var dCampus = C.delivery.campus, dIndia = C.delivery.india;

    $("#delivery-options").innerHTML =
      '<label class="choice"><input type="radio" name="delivery" value="campus" checked><span><b>' + esc(dCampus.label) + ' · FREE</b><span class="muted">' + esc(dCampus.note) + '</span></span></label>' +
      '<label class="choice"><input type="radio" name="delivery" value="india"><span><b>' + esc(dIndia.label) + ' · ' + rupees(dIndia.fee) + '</b><span class="muted">' + esc(dIndia.note) + ' · free above ' + rupees(dIndia.freeAbove) + '</span></span></label>';

    function drawPayment() {
      var html =
        '<label class="choice' + (config.razorpayEnabled ? "" : " disabled") + '"><input type="radio" name="payment" value="online"' + (config.razorpayEnabled ? " checked" : " disabled") + '>' +
        '<span><b>Pay online · UPI, cards, netbanking</b><span class="muted">' + (config.razorpayEnabled ? "Secured by Razorpay. You'll pay in a Razorpay window." : "Online payment is being set up — please choose Cash on Delivery for now.") + '</span></span></label>';
      if (C.codEnabled) {
        html += '<label class="choice"><input type="radio" name="payment" value="cod"' + (config.razorpayEnabled ? "" : " checked") + '><span><b>Cash on Delivery</b><span class="muted">Pay in cash or UPI when your popcorn arrives.</span></span></label>';
      }
      $("#payment-options").innerHTML = html;
      updateButton();
    }

    function method() { var r = form.querySelector("input[name=delivery]:checked"); return r ? r.value : "campus"; }
    function pay() { var r = form.querySelector("input[name=payment]:checked"); return r ? r.value : null; }

    function drawSummary() {
      var items = loadCart();
      var box = $("#summary");
      if (!items.length) {
        box.innerHTML = '<div class="empty"><div class="big">🍿</div><p>Your cart is empty.</p><a class="btn btn-yellow" href="/#shop">Shop flavours</a></div>';
        $("#place-order").disabled = true;
        return;
      }
      $("#place-order").disabled = false;
      var sub = subtotal(items), ship = shippingFor(method(), sub);
      box.innerHTML = items.map(function (i) { return lineHTML(i, false); }).join("") +
        '<div style="margin-top:16px"><div class="row"><span>Subtotal</span><span>' + rupees(sub) + '</span></div>' +
        '<div class="row"><span>Delivery</span><span>' + (ship ? rupees(ship) : "FREE") + '</span></div>' +
        '<div class="row total" style="margin-top:10px"><span>Total</span><span>' + rupees(sub + ship) + '</span></div>' +
        '<p class="muted" style="margin:6px 0 0">Inclusive of all taxes</p></div>';
      updateButton();
    }
    function updateButton() {
      var items = loadCart();
      var sub = subtotal(items), total = sub + shippingFor(method(), sub);
      var b = $("#place-order");
      b.textContent = pay() === "online" ? "Pay " + rupees(total) : "Place order · " + rupees(total);
    }

    function addressHint() {
      var india = method() === "india";
      $("#addr-label").textContent = india ? "Full address (house, street, area)" : "Hostel / block & room number";
      $all(".india-only").forEach(function (el) {
        el.style.display = india ? "" : "none";
        $all("input", el).forEach(function (i) { i.required = india; });
      });
    }

    form.addEventListener("change", function () { addressHint(); drawSummary(); });
    onCartChange = drawSummary;
    addressHint();
    drawSummary();
    drawPayment();

    fetch("/api/config").then(function (r) { return r.json(); }).then(function (cfg) {
      config = cfg || config; drawPayment();
    }).catch(function () { drawPayment(); });

    function showError(msg) {
      var e = $("#form-error"); e.textContent = msg; e.style.display = "block";
      e.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      $("#form-error").style.display = "none";
      var items = loadCart();
      if (!items.length) return showError("Your cart is empty.");
      var fd = new FormData(form);
      var customer = {
        name: (fd.get("name") || "").trim(),
        phone: (fd.get("phone") || "").trim(),
        email: (fd.get("email") || "").trim(),
        address: (fd.get("address") || "").trim(),
        city: (fd.get("city") || "").trim(),
        state: (fd.get("state") || "").trim(),
        pincode: (fd.get("pincode") || "").trim(),
        notes: (fd.get("notes") || "").trim()
      };
      if (!/^[6-9]\d{9}$/.test(customer.phone.replace(/\D/g, "").slice(-10))) return showError("Please enter a valid 10-digit mobile number.");
      if (method() === "india" && !/^\d{6}$/.test(customer.pincode)) return showError("Please enter a valid 6-digit PIN code.");
      var payment = pay();
      if (!payment) return showError("Please choose a payment method.");

      var btn = $("#place-order");
      btn.disabled = true; btn.textContent = "Placing order…";
      var payload = { items: items, delivery: method(), payment: payment, customer: customer };

      fetch("/api/create-order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || "Something went wrong"); return j; }); })
        .then(function (res) {
          if (payment === "cod") return finish(res.orderId, "cod");
          if (!window.Razorpay) throw new Error("Payment window failed to load. Check your connection and try again.");
          var rzp = new window.Razorpay({
            key: res.keyId,
            amount: res.amount,
            currency: "INR",
            name: "Crunch Club",
            description: "Popcorn order " + res.orderId,
            order_id: res.razorpayOrderId,
            prefill: { name: customer.name, email: customer.email, contact: customer.phone },
            notes: { crunch_order: res.orderId },
            theme: { color: "#1e1b18" },
            handler: function (resp) {
              btn.textContent = "Confirming payment…";
              fetch("/api/verify-payment", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ orderId: res.orderId, razorpay_order_id: resp.razorpay_order_id, razorpay_payment_id: resp.razorpay_payment_id, razorpay_signature: resp.razorpay_signature })
              })
                .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || "Payment could not be verified"); return j; }); })
                .then(function () { finish(res.orderId, "paid"); })
                .catch(function (err) { showError(err.message + " If money was deducted, contact us with order " + res.orderId + "."); resetBtn(); });
            },
            modal: { ondismiss: function () { showError("Payment cancelled. You can try again or choose Cash on Delivery."); resetBtn(); } }
          });
          rzp.on("payment.failed", function (r) { showError("Payment failed: " + ((r.error && r.error.description) || "please try again") + "."); });
          rzp.open();
        })
        .catch(function (err) { showError(err.message); resetBtn(); });

      function resetBtn() { btn.disabled = false; updateButton(); }
    });

    function finish(orderId, status) {
      try { window.localStorage.removeItem(CART_KEY); } catch (e) {}
      memoryCart = [];
      location.href = "/success.html?order=" + encodeURIComponent(orderId) + "&status=" + status;
    }
  }

  // ---------- success ----------
  function renderSuccess() {
    var el = $("#order-id");
    if (!el) return;
    var q = new URLSearchParams(location.search);
    el.textContent = "Order " + (q.get("order") || "");
    $("#pay-status").textContent = q.get("status") === "paid"
      ? "Payment received. We'll message you on WhatsApp when it's on its way."
      : "Cash on Delivery — keep cash or UPI ready. We'll message you on WhatsApp before delivery.";
  }

  // ---------- boot ----------
  document.addEventListener("DOMContentLoaded", function () {
    renderChrome();
    renderHome();
    renderProduct();
    renderCheckout();
    renderSuccess();
    renderCart();
  });
})();
