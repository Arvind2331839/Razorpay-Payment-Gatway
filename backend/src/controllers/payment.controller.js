const razorpay = require("../config/razorpay");
const crypto = require("crypto");

// 1. ORDER CREATE
exports.createOrder = async (req, res) => {
  console.log("createOrder api called")
  const { amount } = req.body;
 console.log("createOrder ",amount)
  const order = await razorpay.orders.create({
    amount: amount * 100, // rupees → paisa
    currency: "INR",
    receipt: "receipt_" + Date.now(),
  });

  res.json(order);
};

// 2. PAYMENT VERIFY
exports.verifyPayment = (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  // ✅ ADD HERE 👇
  if (expectedSignature === razorpay_signature) {
    return res.json({ status: "success" });
  } else {
    return res.json({ status: "pending" });
  }
};

