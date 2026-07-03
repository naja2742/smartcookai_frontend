import { useState } from "react";
import { CreditCard, Lock, Truck, MapPin, CheckCircle } from "lucide-react";

export default function Payment({ cart, totalPrice, setScreen, onPlaceOrder }) {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    try {
      setLoading(true);
      if (onPlaceOrder) {
        await onPlaceOrder();
      }
    } catch (error) {
      console.error("Payment failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const deliveryFee = 5;
  const discount = 3;
  const finalTotal = totalPrice + deliveryFee - discount;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* LEFT - FORM */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8 space-y-8">

          <h2 className="text-3xl font-black text-gray-900">
            Checkout
          </h2>

          {/* ADDRESS */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="text-red-600" />
              <h3 className="font-bold text-lg">Delivery Address</h3>
            </div>

            <input
              placeholder="Full Name"
              className="w-full mb-3 h-12 px-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
            />

            <input
              placeholder="Street Address"
              className="w-full mb-3 h-12 px-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-400"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="City"
                className="h-12 px-4 border border-gray-200 rounded-xl outline-none"
              />

              <input
                placeholder="Pincode"
                className="h-12 px-4 border border-gray-200 rounded-xl outline-none"
              />
            </div>
          </div>

          {/* PAYMENT METHOD */}
          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <CreditCard className="text-red-600" />
              Payment Method
            </h3>

            <div className="space-y-3">

              <button
                onClick={() => setPaymentMethod("card")}
                className={`w-full p-4 rounded-xl border flex justify-between ${
                  paymentMethod === "card"
                    ? "border-red-600 bg-red-50"
                    : "border-gray-200"
                }`}
              >
                <span>Card Payment</span>
                {paymentMethod === "card" && <CheckCircle className="text-red-600" />}
              </button>

              <button
                onClick={() => setPaymentMethod("cod")}
                className={`w-full p-4 rounded-xl border flex justify-between ${
                  paymentMethod === "cod"
                    ? "border-red-600 bg-red-50"
                    : "border-gray-200"
                }`}
              >
                <span>Cash on Delivery</span>
                {paymentMethod === "cod" && <CheckCircle className="text-red-600" />}
              </button>

            </div>
          </div>

          {/* CARD DETAILS */}
          {paymentMethod === "card" && (
            <div className="space-y-3">
              <input
                placeholder="Card Number"
                className="w-full h-12 px-4 border border-gray-200 rounded-xl"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="MM/YY"
                  className="h-12 px-4 border border-gray-200 rounded-xl"
                />

                <input
                  placeholder="CVV"
                  className="h-12 px-4 border border-gray-200 rounded-xl"
                />
              </div>
            </div>
          )}

        </div>

        {/* RIGHT - SUMMARY */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8 space-y-6 h-fit">

          <h2 className="text-2xl font-black text-gray-900">
            Order Summary
          </h2>

          <div className="space-y-4 text-gray-600">

            <div className="flex justify-between">
              <span>Items Total</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="text-red-600">₹{deliveryFee.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Discount</span>
              <span className="text-green-600">-₹{discount.toFixed(2)}</span>
            </div>

          </div>

          <hr />

          <div className="flex justify-between font-black text-xl">
            <span>Total</span>
            <span className="text-red-600">₹{finalTotal.toFixed(2)}</span>
          </div>

          {/* DELIVERY INFO */}
          <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-3">
            <Truck className="text-red-600" />
            <p className="text-sm text-gray-700">
              Estimated delivery: <b>30–45 mins</b>
            </p>
          </div>

          {/* PAY BUTTON */}
          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
          >
            <Lock size={18} />
            {loading ? "Processing..." : "Pay Securely"}
          </button>

          <p className="text-xs text-gray-400 text-center">
            Your payment is encrypted and secure
          </p>

        </div>

      </div>
    </div>
  );
}