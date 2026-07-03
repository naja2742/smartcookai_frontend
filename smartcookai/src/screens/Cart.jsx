import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";

export default function Cart({
  cart,
  totalPrice,
  loading,
  checkoutLoading,
  onRemove,
  onIncrease,
  onDecrease,
  onCheckout,
}) {
  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-10 px-4 sm:px-5">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-6 sm:mb-8">
          <ShoppingCart className="text-red-600" size={24} sm:size={28} />
          <h1 className="text-2xl sm:text-3xl font-black">My Cart</h1>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((item) => (
              <div key={item} className="h-28 sm:h-32 bg-white rounded-2xl sm:rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : cart.length === 0 ? (
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-center shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold mb-2">Cart is Empty</h2>
            <p className="text-gray-500">Add products from the store to get started.</p>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl flex gap-4 sm:gap-5 shadow-sm border border-gray-100"
              >
                <img
                  src={item.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200"}
                  alt={item.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl sm:rounded-2xl object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-bold text-base sm:text-lg">{item.name}</h3>
                  <p className="text-gray-500 text-sm sm:text-base">₹{item.price}</p>

                  <div className="flex items-center gap-2 sm:gap-3 mt-2 sm:mt-3">
                    <button
                      onClick={() => onDecrease(item.id)}
                      className="p-1.5 sm:p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus size={14} sm:size={16} />
                    </button>
                    <span className="font-bold text-base sm:text-lg">{item.quantity}</span>
                    <button
                      onClick={() => onIncrease(item.id)}
                      className="p-1.5 sm:p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus size={14} sm:size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between items-end">
                  <p className="font-bold text-base sm:text-lg">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-red-600 hover:text-red-700 transition-colors"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 size={18} sm:size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {cart.length > 0 && (
          <div className="mt-8 sm:mt-10 bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between font-bold text-base sm:text-lg">
              <span>Total</span>
              <span className="text-red-600">₹{totalPrice.toFixed(2)}</span>
            </div>

            <button
              onClick={onCheckout}
              disabled={checkoutLoading}
              className="w-full mt-4 sm:mt-5 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold transition-colors"
              aria-label="Proceed to checkout"
            >
              {checkoutLoading ? "Placing Order..." : "Checkout"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
