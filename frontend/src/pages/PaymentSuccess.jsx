import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const PaymentSuccess = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
        <CheckCircleIcon className="h-20 w-20 text-green-500 mx-auto" />

        <h1 className="text-2xl font-bold text-green-600 mt-4">
          Payment Successful 🎉
        </h1>

        <p className="text-gray-600 mt-2">
          Thank you! Your payment has been completed successfully.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default PaymentSuccess;
