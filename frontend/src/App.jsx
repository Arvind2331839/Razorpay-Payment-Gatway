import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PaymentButton from "./components/PaymentButton";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentFailed from "./pages/PaymentFailed";
import PaymentPending from "./pages/PaymentPending";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PaymentButton />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-failed" element={<PaymentFailed />} />
          <Route path="/payment-pending" element={<PaymentPending />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
