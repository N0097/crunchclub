const { razorpayEnabled, isTestMode, send } = require("./_lib");

// GET /api/config tells the checkout whether online payment is on.
module.exports = async (req, res) => {
  const on = razorpayEnabled();
  send(res, 200, { razorpayEnabled: on, testMode: on ? isTestMode() : null });
};
