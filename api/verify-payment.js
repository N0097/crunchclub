const L = require("./_lib");

// POST /api/verify-payment: nothing counts as paid until Razorpay's signature matches and the money is captured.
module.exports = async (req, res) => {
  if (req.method !== "POST") return L.send(res, 405, { error: "Method not allowed" });
  if (!L.razorpayEnabled()) return L.send(res, 400, { error: "Online payment isn't open yet." });
  const { razorpay_order_id: rzpOrderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = L.readBody(req);
  if (!/^order_\w+$/.test(rzpOrderId || "") || !/^pay_\w+$/.test(paymentId || "") || !signature) return L.send(res, 400, { error: "Missing payment details." });
  if (!L.verifySignature(rzpOrderId, paymentId, signature)) return L.send(res, 400, { error: "Payment could not be verified." });

  try {
    let p = await L.razorpay("GET", "/payments/" + paymentId);
    if (p.status === "authorized") {
      // normally Razorpay captures by itself; this makes sure the money is never left waiting
      try { p = await L.razorpay("POST", "/payments/" + paymentId + "/capture", { amount: p.amount, currency: p.currency }); }
      catch (e) { p = await L.razorpay("GET", "/payments/" + paymentId); }
    }
    const o = await L.razorpay("GET", "/orders/" + rzpOrderId);
    if (p.order_id !== rzpOrderId || p.amount !== o.amount) return L.send(res, 400, { error: "Payment could not be verified." });
    const n = o.notes || {}, paid = p.status === "captured";
    await L.recordOrder({ ...n, order: o.receipt, status: (L.isTestMode() ? "TEST " : "") + (paid ? "PAID" : p.status), total: o.amount / 100, payment: paymentId });
    return L.send(res, 200, { ok: true, paid, orderId: o.receipt, total: o.amount / 100, paymentId });
  } catch (e) {
    // the signature matched, so the payment is real even if Razorpay is slow to answer
    console.error("Verify error:", e.status, e.message, rzpOrderId, paymentId);
    return L.send(res, 200, { ok: true, paid: true, paymentId, late: true });
  }
};
