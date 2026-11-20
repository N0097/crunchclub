const { razorpayEnabled, RZP_KEY_ID, send } = require("./_lib");

module.exports = (req, res) => {
  send(res, 200, { razorpayEnabled: razorpayEnabled(), keyId: razorpayEnabled() ? RZP_KEY_ID : null });
};
