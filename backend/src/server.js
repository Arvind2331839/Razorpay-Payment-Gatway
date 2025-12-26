require("dotenv").config();
const express = require("express");
const cors = require("cors");   // ✅ missing line

const paymentRoutes = require("./routes/payment.routes");

const app = express();

// app.use(cors());                // ✅ now cors is defined
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true
}));

app.use(express.json());

const port = process.env.PORT || 7000;

app.use("/api/payment", paymentRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the 'Razorpay payment gateway' Home page");
});

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}/`);
});
