const { razorpayEnabled, isTestMode, keysCheck, send } = require("./_lib");

// GET /api/config tells the checkout whether online payment is on.
// GET /api/config?keys=1 also says whether Razorpay accepts our keys, for example "live, accepted".
module.exports = async (req, res) => {
  const on = razorpayEnabled();
  const out = { razorpayEnabled: on, testMode: on ? isTestMode() : null };
  if (/[?&]keys=1(&|$)/.test(req.url || "")) out.keys = await keysCheck();
  send(res, 200, out);
};
