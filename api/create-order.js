const L = require("./_lib");

module.exports = async (req, res) => {
  if (req.method !== "POST") return L.send(res, 405, { error: "Method not allowed" });
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }

  // ---- Test payment (test keys only): a ₹1 order to check the Razorpay connection ----
  if (body && body.test === true) {
    if (!L.razorpayEnabled()) return L.send(res, 400, { error: "Razorpay keys aren't set on this deployment." });
    if (!L.isTestMode()) return L.send(res, 403, { error: "Test payments only work with test keys." });
    const testId = "TEST-" + L.newOrderId().slice(3);
    try {
      const o = await L.razorpay("POST", "/orders", { amount: 100, currency: "INR", receipt: testId, notes: { test: "1", crunch_order: testId } });
      return L.send(res, 200, { orderId: testId, razorpayOrderId: o.id, order_id: o.id, amount: o.amount, currency: o.currency, keyId: L.RZP_KEY_ID, total: 1 });
    } catch (e) {
      return razorpayError(res, e);
    }
  }

  let order;
  try {
    order = L.priceOrder(body || {});
  } catch (e) {
    return L.send(res, 400, { error: e.message });
  }
  const orderId = L.newOrderId();
  const c = order.customer;
  const fullAddress = [c.address, c.city, c.state, c.pincode].filter(Boolean).join(", ");

  // ---- Cash on Delivery ----
  if (body.payment === "cod") {
    if (!L.CATALOG.codEnabled) return L.send(res, 400, { error: "Cash on Delivery is not available right now." });
    await L.recordOrder({
      orderId, status: "COD - to collect", payment: "Cash on Delivery",
      name: c.name, phone: c.phone, email: c.email, delivery: order.deliveryLabel, address: fullAddress, notes: c.notes,
      items: L.itemsSummary(order.lines), subtotal: order.subtotal, shipping: order.shipping, total: order.total,
      razorpayPaymentId: "",
    });
    return L.send(res, 200, { orderId, total: order.total });
  }

  // ---- Online (Razorpay) ----
  if (!L.razorpayEnabled()) return L.send(res, 400, { error: "Online payment isn't set up yet. Please choose Cash on Delivery." });
  const amount = Math.round(order.total * 100); // paise
  if (!(amount >= 100)) return L.send(res, 400, { error: "The order total must be at least ₹1." });
  try {
    // Order details travel inside the Razorpay order (notes), so we can read them back after payment.
    const rzpOrder = await L.razorpay("POST", "/orders", {
      amount,
      currency: "INR",
      receipt: orderId,
      notes: {
        crunch_order: orderId,
        name: c.name.slice(0, 250),
        phone: c.phone.slice(0, 250),
        email: c.email.slice(0, 250),
        delivery: order.deliveryLabel.slice(0, 250),
        address: fullAddress.slice(0, 250),
        notes: c.notes.slice(0, 250),
        items: L.itemsSummary(order.lines).slice(0, 250),
        subtotal: String(order.subtotal),
        shipping: String(order.shipping),
      },
    });
    return L.send(res, 200, {
      orderId, razorpayOrderId: rzpOrder.id, order_id: rzpOrder.id, amount: rzpOrder.amount, currency: rzpOrder.currency, keyId: L.RZP_KEY_ID, total: order.total,
    });
  } catch (e) {
    return razorpayError(res, e);
  }
};

function razorpayError(res, e) {
  if (e.status === 401) {
    console.error("Razorpay rejected the API keys (check RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET in Vercel):", e.message);
    return L.send(res, 401, { error: "Online payment isn't available right now. Please try again later." });
  }
  console.error("Razorpay order error:", e.status, e.message);
  return L.send(res, 500, { error: "Couldn't start the payment. Please try again." });
}
