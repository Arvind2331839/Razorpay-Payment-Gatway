import { useNavigate } from "react-router-dom";

const PaymentButton = () => {
  const navigate = useNavigate();

  const payNow = async () => {
    // 1. ORDER CREATE (backend)
    const order = await fetch(
      "http://localhost:5000/api/payment/create-order",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 500 }),
      }
    ).then((res) => res.json());

    // 2. RAZORPAY POPUP
    const options = {
      key: "rzp_test_xxxxx",
      order_id: order.id,
      amount: order.amount,
      currency: "INR",

      // ✅ SUCCESS CASE
      handler: async function (response) {
        const result = await fetch(
          "http://localhost:5000/api/payment/verify",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          }
        ).then((res) => res.json());

        if (result.status === "success") {
          navigate("/payment-success");
        } else {
          // signature mismatch / confirmation nahi mila
          navigate("/payment-pending");
        }
      },
    };

    const rzp = new window.Razorpay(options);

    // ❌ FAILED CASE
    rzp.on("payment.failed", function () {
      navigate("/payment-failed");
    });

    rzp.open();
  };

  return <button onClick={payNow}>Pay ₹500</button>;
};

export default PaymentButton;
