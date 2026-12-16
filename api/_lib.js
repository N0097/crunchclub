// Shared helpers for the order API. Files starting with "_" are not exposed as URLs.
const crypto = require("crypto");
const CATALOG = require("../catalog.js");

const RZP_KEY_ID = process.env.RAZORPAY_KEY_ID || "";
const RZP_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "";
const ORDERS_WEBHOOK_URL = process.env.ORDERS_WEBHOOK_URL || "";

function razorpayEnabled() {
  return Boolean(RZP_KEY_ID && RZP_KEY_SECRET);
}

// Test keys (rzp_test_...) move no real money; live keys start with rzp_live_.
function isTestMode() {
  return RZP_KEY_ID.startsWith("rzp_test_");
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function clean(v, max) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max || 200);
}

// Re-price the cart on the server from catalog.js so browser prices can't be tampered with.
function priceOrder(body) {
  const items = Array.isArray(body && body.items) ? body.items : [];
  if (!items.length || items.length > 30) throw new Error("Your cart is empty.");
  const lines = items.map((i) => {
    const p = CATALOG.products.find((x) => x.id === i.id);
    const unit = p && p.prices[i.size];
    const qty = Math.floor(Number(i.qty));
    if (p && !unit) throw new Error(p.name + " can't be ordered yet: its price isn't set.");
    if (!p || !(qty >= 1 && qty <= 20)) throw new Error("Something in your cart is no longer available. Please refresh and try again.");
    const size = CATALOG.sizes.find((s) => s.id === i.size);
    return { id: p.id, name: p.name, size: size ? size.label : i.size, qty, unit, total: unit * qty };
  });
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const method = body.delivery === "india" ? "india" : "campus";
  const d = CATALOG.delivery[method];
  const shipping = d.freeAbove && subtotal >= d.freeAbove ? 0 : d.fee;

  const c = body.customer || {};
  const customer = {
    name: clean(c.name, 80),
    phone: clean(c.phone, 20),
    email: clean(c.email, 120),
    address: clean(c.address, 300),
    city: clean(c.city, 60),
    state: clean(c.state, 60),
    pincode: clean(c.pincode, 10),
    notes: clean(c.notes, 200),
  };
  if (!customer.name) throw new Error("Please enter your name.");
  if (!/^[6-9]\d{9}$/.test(customer.phone.replace(/\D/g, "").slice(-10))) throw new Error("Please enter a valid 10-digit mobile number.");
  if (!customer.address) throw new Error("Please enter your delivery address.");
  if (method === "india" && !/^\d{6}$/.test(customer.pincode)) throw new Error("Please enter a valid 6-digit PIN code.");

  return { lines, subtotal, shipping, total: subtotal + shipping, delivery: method, deliveryLabel: d.label, customer };
}

function newOrderId() {
  const d = new Date();
  const ist = new Date(d.getTime() + 5.5 * 3600 * 1000);
  const ymd = ist.toISOString().slice(2, 10).replace(/-/g, "");
  return "CC-" + ymd + "-" + crypto.randomBytes(3).toString("hex").toUpperCase();
}

function itemsSummary(lines) {
  return lines.map((l) => `${l.qty}x ${l.name} (${l.size})`).join(", ");
}

async function razorpay(method, path, body) {
  const auth = Buffer.from(RZP_KEY_ID + ":" + RZP_KEY_SECRET).toString("base64");
  const r = await fetch("https://api.razorpay.com/v1" + path, {
    method,
    headers: { Authorization: "Basic " + auth, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error((json.error && json.error.description) || "Razorpay request failed");
    err.status = r.status; // 401 means Razorpay rejected the keys
    throw err;
  }
  return json;
}

function verifySignature(rzpOrderId, paymentId, signature) {
  const expected = crypto.createHmac("sha256", RZP_KEY_SECRET).update(rzpOrderId + "|" + paymentId).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(String(signature || ""));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Send the order to the team's Google Sheet (see SETUP.md). Always also logged in Vercel → Logs.
async function recordOrder(order) {
  const row = {
    time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    ...order,
  };
  console.log("ORDER " + JSON.stringify(row));
  if (!ORDERS_WEBHOOK_URL) return;
  try {
    await fetch(ORDERS_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(row),
      redirect: "follow",
    });
  } catch (e) {
    console.error("Could not send order to Google Sheet:", e.message);
  }
}

module.exports = {
  CATALOG, RZP_KEY_ID, razorpayEnabled, isTestMode, send, priceOrder, newOrderId, itemsSummary,
  razorpay, verifySignature, recordOrder,
};
