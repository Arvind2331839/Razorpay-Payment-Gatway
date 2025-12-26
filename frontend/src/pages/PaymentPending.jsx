import { ClockIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const PaymentPending = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
        <ClockIcon className="h-20 w-20 text-yellow-500 mx-auto animate-pulse" />

        <h1 className="text-2xl font-bold text-yellow-600 mt-4">
          Payment Pending ⏳
        </h1>

        <p className="text-gray-600 mt-2">
          We are confirming your payment. Please wait or refresh after some time.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default PaymentPending;
