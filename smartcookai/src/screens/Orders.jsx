import { useEffect, useState } from "react";
import { Package, Clock3 } from "lucide-react";
import { orderService } from "../api/services";
import { useAuth } from "../context/AuthContext";

export default function Orders({ setScreen }) {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      if (!isAuthenticated) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await orderService.getMyOrders();
        setOrders(res.data);
      } catch (err) {
        setError("Unable to load orders.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-5 py-12 sm:py-16 text-center">
        <Package className="mx-auto text-red-600 mb-4" size={36} sm:size={40} />
        <h1 className="text-2xl sm:text-3xl font-bold mb-3">Sign in to view orders</h1>
        <p className="text-gray-500 mb-6">Track your food delivery history after login.</p>
        <button
          onClick={() => setScreen("auth")}
          className="bg-red-600 hover:bg-red-700 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold transition-colors"
          aria-label="Sign in to view orders"
        >
          Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-5 py-8 sm:py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-black mb-2">My Orders</h1>
        <p className="text-gray-500 mb-6 sm:mb-8">Your recent food delivery orders</p>

        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-24 sm:h-28 bg-white rounded-2xl animate-pulse" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="bg-red-50 border border-red-100 text-red-600 rounded-2xl p-4">
            {error}
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center shadow-sm">
            <Package className="mx-auto text-gray-400 mb-4" size={32} sm:size={36} />
            <h2 className="text-xl font-bold mb-2">No orders yet</h2>
            <p className="text-gray-500 mb-6">Browse the store and place your first order.</p>
            <button
              onClick={() => setScreen("store")}
              className="bg-red-600 hover:bg-red-700 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold transition-colors"
              aria-label="Go to store to place first order"
            >
              Go to Store
            </button>
          </div>
        )}

        {!loading &&
          orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 mb-4 shadow-sm border border-gray-100">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs sm:text-sm text-gray-500">Order #{order.id}</p>
                  <p className="text-xl sm:text-2xl font-bold text-red-600">₹{order.total_price}</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-2 rounded-full bg-red-50 text-red-600 px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-semibold capitalize">
                    <Clock3 size={12} sm:size={14} />
                    {order.order_status}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-500 mt-2 capitalize">
                    Payment: {order.payment_status}
                  </p>
                </div>
              </div>

              {order.items?.length > 0 && (
                <div className="space-y-2 border-t pt-3 sm:pt-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between text-xs sm:text-sm">
                      <span>{item.product_name} x {item.quantity}</span>
                      <span className="font-semibold">₹{item.price}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
