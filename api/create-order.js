const L = require("./_lib");

module.exports = async (req, res) => {
  if (req.method !== "POST") return L.send(res, 405, { error: "Method not allowed" });
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }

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
  try {
    // Order details travel inside the Razorpay order (notes), so we can read them back after payment.
    const rzpOrder = await L.razorpay("POST", "/orders", {
      amount: order.total * 100, // paise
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
      orderId, razorpayOrderId: rzpOrder.id, amount: rzpOrder.amount, keyId: L.RZP_KEY_ID, total: order.total,
    });
  } catch (e) {
    console.error("Razorpay order error:", e.message);
    return L.send(res, 502, { error: "Couldn't start the payment. Please try again or choose Cash on Delivery." });
  }
};
