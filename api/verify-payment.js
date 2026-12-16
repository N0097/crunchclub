const L = require("./_lib");

module.exports = async (req, res) => {
  if (req.method !== "POST") return L.send(res, 405, { error: "Method not allowed" });
  if (!L.razorpayEnabled()) return L.send(res, 400, { error: "Online payment isn't set up." });
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};

  const { razorpay_order_id: rzpOrderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = b;
  if (!rzpOrderId || !paymentId || !signature) {
    return L.send(res, 400, { error: "Missing payment details." });
  }
  // HMAC-SHA256(order_id + "|" + payment_id, key secret) must match Razorpay's signature; otherwise nothing is marked paid
  if (!L.verifySignature(rzpOrderId, paymentId, signature)) {
    return L.send(res, 400, { error: "Payment could not be verified." });
  }

  try {
    // Read the order back from Razorpay (trusted copy of amount + customer details)
    const o = await L.razorpay("GET", "/orders/" + encodeURIComponent(rzpOrderId));
    const n = o.notes || {};
    await L.recordOrder({
      orderId: n.crunch_order || b.orderId || "", status: n.test ? "TEST PAYMENT (no real money)" : "PAID", payment: "Online (Razorpay)",
      name: n.name || "", phone: n.phone || "", email: n.email || "", delivery: n.delivery || "",
      address: n.address || "", notes: n.notes || "", items: n.items || "",
      subtotal: Number(n.subtotal || 0), shipping: Number(n.shipping || 0), total: o.amount / 100,
      razorpayPaymentId: paymentId,
    });
    return L.send(res, 200, { ok: true, orderId: n.crunch_order || b.orderId });
  } catch (e) {
    console.error("Verify error:", e.message, rzpOrderId, paymentId);
    await L.recordOrder({
      orderId: b.orderId || "", status: "PAID - see Razorpay dashboard for details", payment: "Online (Razorpay)",
      razorpayPaymentId: paymentId, razorpayOrderId: rzpOrderId,
    });
    // Signature was valid, so the payment is real — still confirm to the customer.
    return L.send(res, 200, { ok: true, orderId: b.orderId, warning: "recorded-late" });
  }
};
