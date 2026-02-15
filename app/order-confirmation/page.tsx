import Link from "next/link";

export default function OrderConfirmationPage() {
  return (
    <div className="py-20 px-4 text-center bg-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Order Confirmed!
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          Thank you for your purchase. Your order has been received and will be
          processed shortly.
        </p>
        <div className="space-x-4">
          <Link
            href="/products"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="inline-block bg-gray-200 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
