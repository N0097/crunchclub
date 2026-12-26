const L = require("./_lib");

// POST /api/create-order checks the address, works out the price on the server and opens a Razorpay order.
module.exports = async (req, res) => {
  if (req.method !== "POST") return L.send(res, 405, { error: "Method not allowed" });
  if (!L.razorpayEnabled()) return L.send(res, 400, { error: "Online payment isn't open yet. Please send your order on WhatsApp." });

  let order;
  try {
    order = L.priceOrder(L.readBody(req));
  } catch (e) {
    return L.send(res, 400, { error: e.message, field: e.field || "" });
  }
  const orderId = L.newOrderId();
  const notes = L.orderNotes(orderId, order);
  try {
    const o = await L.razorpay("POST", "/orders", { amount: Math.round(order.total * 100), currency: "INR", receipt: orderId, notes, payment: L.COLLECT });
    return L.send(res, 200, {
      orderId, order_id: o.id, amount: o.amount, currency: o.currency, keyId: L.RZP_KEY_ID, notes,
      subtotal: order.subtotal, shipping: order.shipping, total: order.total, testMode: L.isTestMode(),
    });
  } catch (e) {
    console.error(e.status === 401 ? "Razorpay rejected the API keys (check them in Vercel):" : "Razorpay order error:", e.status, e.message);
    return L.send(res, 502, { error: "We couldn't start the payment. Please try again in a minute." });
  }
};
