// Shared helpers for the order API. Files starting with "_" are not exposed as URLs.
const crypto = require("crypto");
const CATALOG = require("../catalog.js");

const RZP_KEY_ID = (process.env.RAZORPAY_KEY_ID || "").trim();
const RZP_KEY_SECRET = (process.env.RAZORPAY_KEY_SECRET || "").trim();
const ORDERS_WEBHOOK_URL = process.env.ORDERS_WEBHOOK_URL || "";

// Test keys (rzp_test_...) move no real money; live keys start with rzp_live_.
function isTestMode() {
  return RZP_KEY_ID.startsWith("rzp_test_");
}

// Test keys work everywhere except the real site. Live keys work only once
// livePayments is true in catalog.js, so adding the keys never starts real payments by itself.
function razorpayEnabled() {
  if (!RZP_KEY_ID || !RZP_KEY_SECRET) return false;
  if (isTestMode()) return process.env.VERCEL_ENV !== "production";
  return RZP_KEY_ID.startsWith("rzp_live_") && CATALOG.livePayments === true;
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function readBody(req) {
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  return b && typeof b === "object" ? b : {};
}

function clean(v, max) {
  return String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max || 200);
}

// A problem the customer can fix; "field" tells the page which box to highlight.
function problem(message, field) {
  const e = new Error(message);
  e.field = field || "";
  return e;
}

const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir",
  "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal",
];

function readCustomer(c, method) {
  const p = {
    name: clean(c.name, 80),
    phone: String(c.phone || "").replace(/\D/g, "").replace(/^(?:91|0)(?=\d{10}$)/, ""),
    email: clean(c.email, 120).toLowerCase(),
    line1: clean(c.line1, 80),
    line2: clean(c.line2, 90),
    landmark: clean(c.landmark, 60),
    city: clean(c.city, 60),
    state: clean(c.state, 60),
    pincode: String(c.pincode || "").replace(/\D/g, "").slice(0, 6),
    note: clean(c.note, 200),
  };
  if (p.name.length < 2) throw problem("Please add your full name.", "name");
  if (!/^[6-9]\d{9}$/.test(p.phone)) throw problem("Please add a 10-digit mobile number.", "phone");
  if (p.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email)) throw problem("That email doesn't look right.", "email");
  if (method === "campus") {
    if (p.line1.length < 2) throw problem("Please add your hostel or building.", "line1");
    if (!p.line2) throw problem("Please add your floor and room.", "line2");
    p.landmark = ""; p.city = "Gurugram"; p.state = "Haryana"; p.pincode = "";
  } else {
    if (!/^[1-9]\d{5}$/.test(p.pincode)) throw problem("Please add a 6-digit PIN code.", "pincode");
    if (p.line1.length < 2) throw problem("Please add your flat, house number or building.", "line1");
    if (p.line2.length < 2) throw problem("Please add your area or street.", "line2");
    if (p.city.length < 2) throw problem("Please add your town or city.", "city");
    if (!STATES.includes(p.state)) throw problem("Please choose your state.", "state");
    const area = (CATALOG.delivery.india || {}).states || [];
    if (area.length && !area.includes(p.state)) throw problem("We don't deliver to " + p.state + " yet, only in " + area.join(" and ") + ".", "state");
  }
  return p;
}

// Re-price the cart on the server from catalog.js so browser prices can't be tampered with.
function priceOrder(body) {
  const items = Array.isArray(body.items) ? body.items : [];
  if (!items.length || items.length > 30) throw problem("Your tub is empty.");
  const lines = items.map((i) => {
    const p = CATALOG.products.find((x) => x.id === (i && i.id));
    const unit = p && Object.prototype.hasOwnProperty.call(p.prices || {}, i.size) ? p.prices[i.size] : 0;
    const qty = Math.floor(Number(i && i.qty));
    if (p && !unit) throw problem(p.name + " can't be ordered right now.");
    if (!p || !(qty >= 1 && qty <= 20)) throw problem("Something in your tub is no longer available. Please refresh and try again.");
    return { id: p.id, name: p.name, size: i.size, sizeLabel: i.size.replace(/(\d)g$/, "$1 g"), qty, unit, total: unit * qty };
  });
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const method = body.delivery === "india" ? "india" : "campus";
  const d = CATALOG.delivery[method];
  if (!d) throw problem("We deliver only on campus for now.");
  if (d.fee == null) throw problem("We confirm the delivery charge for your address on WhatsApp first. Please send the order there.");
  const shipping = d.freeAbove && subtotal >= d.freeAbove ? 0 : d.fee;
  const customer = readCustomer(body.customer || {}, method);
  return { lines, subtotal, shipping, total: subtotal + shipping, delivery: method, deliveryLabel: d.label, customer };
}

function newOrderId() {
  const ist = new Date(Date.now() + 5.5 * 3600 * 1000);
  const ymd = ist.toISOString().slice(2, 10).replace(/-/g, "");
  return "CC-" + ymd + "-" + crypto.randomBytes(3).toString("hex").toUpperCase();
}

const itemText = (l) => `${l.qty} x ${l.name} ${l.sizeLabel}`;

// Everything the team needs to pack and deliver, kept inside the Razorpay order.
// Razorpay allows 15 notes of 256 characters, so a long item list is split over several notes.
function orderNotes(orderId, o) {
  const c = o.customer;
  const n = { order: orderId, name: c.name, phone: c.phone };
  if (c.email) n.email = c.email;
  n.delivery = o.delivery === "campus" ? "Campus, Masters' Union" : "Courier";
  n.address = [c.line1, c.line2, c.landmark && "Near " + c.landmark].filter(Boolean).join(", ").slice(0, 250);
  n.place = [c.city, c.state, c.pincode].filter(Boolean).join(", ").slice(0, 250);
  const parts = [""];
  for (const l of o.lines) {
    const t = itemText(l), last = parts.length - 1;
    if (!parts[last]) parts[last] = t;
    else if ((parts[last] + "; " + t).length <= 250) parts[last] += "; " + t;
    else parts.push(t);
  }
  parts.slice(0, 4).forEach((t, i) => { n[i ? "items_" + (i + 1) : "items"] = t; });
  if (c.note) n.note = c.note;
  n.amounts = `Popcorn Rs ${o.subtotal}, delivery Rs ${o.shipping}, total Rs ${o.total}`;
  return n;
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

// Are the keys in place, and does Razorpay accept them? Asks for an order that doesn't exist: good keys
// get "no such order", bad keys get 401. No money, no customer details. The answer is kept for 10 minutes.
let keysAnswer = null;
async function keysCheck() {
  if (!RZP_KEY_ID || !RZP_KEY_SECRET) return "missing";
  if (keysAnswer && Date.now() < keysAnswer.until) return keysAnswer.text;
  let answer = "accepted";
  try {
    await razorpay("GET", "/orders/order_00000000000000");
  } catch (e) {
    answer = e.status === 401 ? "rejected" : e.status >= 400 && e.status < 500 ? "accepted" : "no answer";
  }
  const kind = isTestMode() ? "test" : RZP_KEY_ID.startsWith("rzp_live_") ? "live" : "unknown";
  keysAnswer = { text: kind + ", " + answer, until: Date.now() + (answer === "no answer" ? 20000 : 600000) };
  return keysAnswer.text;
}

// Razorpay collects the money by itself, even if the customer closes the page right after paying.
// A payment the bank confirms more than an hour late is not taken: it goes back to the customer
// after 5 days (7200 minutes) unless someone collects it by hand in the Razorpay dashboard.
const COLLECT = {
  capture: "automatic",
  capture_options: { automatic_expiry_period: 60, manual_expiry_period: 7200, refund_speed: "normal" },
};

function verifySignature(rzpOrderId, paymentId, signature) {
  const expected = crypto.createHmac("sha256", RZP_KEY_SECRET).update(rzpOrderId + "|" + paymentId).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(String(signature || ""));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Paid orders live in the Razorpay dashboard. The server log only gets the order number and amount,
// never the customer's details. If a sheet address is set, the full order is sent there too.
async function recordOrder(order) {
  console.log("ORDER " + JSON.stringify({ order: order.order, status: order.status, total: order.total, payment: order.payment }));
  if (!ORDERS_WEBHOOK_URL) return;
  try {
    await fetch(ORDERS_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }), ...order }),
      redirect: "follow",
    });
  } catch (e) {
    console.error("Could not send the order to the sheet:", e.message);
  }
}

module.exports = {
  CATALOG, STATES, RZP_KEY_ID, razorpayEnabled, isTestMode, send, readBody, priceOrder, newOrderId, orderNotes,
  razorpay, keysCheck, COLLECT, verifySignature, recordOrder,
};
