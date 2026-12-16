const { razorpayEnabled, isTestMode, RZP_KEY_ID, razorpay, send } = require("./_lib");

// GET /api/config tells the checkout whether online payment is on.
// GET /api/config?check=1 also asks Razorpay whether the keys work (read-only).
module.exports = async (req, res) => {
  const on = razorpayEnabled();
  const out = { razorpayEnabled: on, keyId: on ? RZP_KEY_ID : null, testMode: on ? isTestMode() : null };
  if (req.query && req.query.check && on) {
    try {
      await razorpay("GET", "/orders?count=1");
      out.keysValid = true;
    } catch (e) {
      out.keysValid = false;
      out.keysError = e.status === 401 ? "Razorpay rejected the keys" : "Couldn't reach Razorpay";
    }
  }
  send(res, 200, out);
};
