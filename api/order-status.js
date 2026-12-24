const L = require("./_lib");

// GET /api/order-status?id=order_...&ref=CC-... : was this order paid?
// Used when a phone jumps to a UPI app and the page misses Razorpay's answer. Gives no personal details.
module.exports = async (req, res) => {
  if (!L.razorpayEnabled()) return L.send(res, 400, { error: "Online payment isn't open yet." });
  const q = new URL(req.url, "http://x").searchParams, id = q.get("id") || "", ref = q.get("ref") || "";
  if (!/^order_\w+$/.test(id) || !/^CC-\d{6}-[0-9A-F]{6}$/.test(ref)) return L.send(res, 400, { error: "Unknown order." });
  try {
    const o = await L.razorpay("GET", "/orders/" + id);
    if (o.receipt !== ref) return L.send(res, 404, { error: "Unknown order." });
    return L.send(res, 200, { paid: o.status === "paid", orderId: ref, total: o.amount / 100 });
  } catch (e) {
    return L.send(res, e.status === 400 ? 404 : 502, { error: "Couldn't check the order." });
  }
};
