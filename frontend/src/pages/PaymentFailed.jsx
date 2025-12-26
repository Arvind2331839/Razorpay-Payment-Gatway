import { XCircleIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const PaymentFailed = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
        <XCircleIcon className="h-20 w-20 text-red-500 mx-auto" />

        <h1 className="text-2xl font-bold text-red-600 mt-4">
          Payment Failed ❌
        </h1>

        <p className="text-gray-600 mt-2">
          Something went wrong. Please try again.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Try Again
        </Link>
      </div>
    </div>
  );
};

export default PaymentFailed;
