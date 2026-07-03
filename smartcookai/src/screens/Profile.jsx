import { User, Mail, Phone, MapPin, Edit, LogOut, ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Profile({ setScreen }) {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-5 py-12 sm:py-16 text-center">
        <User className="mx-auto text-red-600 mb-4" size={36} sm:size={40} />
        <h1 className="text-2xl sm:text-3xl font-bold mb-3">Sign in to view your profile</h1>
        <button
          onClick={() => setScreen("auth")}
          className="bg-red-600 hover:bg-red-700 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold transition-colors"
          aria-label="Sign in to view profile"
        >
          Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 sm:py-12 px-4 sm:px-5">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
          <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl sm:rounded-3xl bg-red-100 flex items-center justify-center text-red-600">
              <User size={48} sm:size={60} />
            </div>

            <div className="flex-1 space-y-2 sm:space-y-3 text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
                {user?.username || "SmartCook User"}
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">Premium food delivery member</p>

              <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600 mt-3 sm:mt-4">
                <div className="flex items-center gap-2">
                  <Mail size={14} sm:size={16} className="text-red-600" />
                  {user?.email || "No email provided"}
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} sm:size={16} className="text-red-600" />
                  {user?.phone || "Phone not added"}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={14} sm:size={16} className="text-red-600" />
                  Delivery address can be added at checkout
                </div>
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3">
              <button className="px-4 sm:px-5 py-2.5 sm:py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold flex items-center gap-2 transition-colors text-sm sm:text-base" aria-label="Edit profile">
                <Edit size={16} sm:size={18} />
                Edit
              </button>
              <button
                onClick={async () => {
                  await logout();
                  setScreen("landing");
                }}
                className="px-4 sm:px-5 py-2.5 sm:py-3 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                aria-label="Logout from account"
              >
                <LogOut size={16} sm:size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-10">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <ShoppingBag className="text-red-600" size={24} sm:size={28} />
            <h3 className="text-2xl sm:text-3xl font-black mt-2 sm:mt-3">Orders</h3>
            <p className="text-gray-500 text-sm sm:text-base">Track your delivery history</p>
            <button
              onClick={() => setScreen("orders")}
              className="mt-3 sm:mt-4 text-red-600 font-semibold hover:text-red-700 transition-colors text-sm sm:text-base"
            >
              View Orders
            </button>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <User className="text-red-600" size={24} sm:size={28} />
            <h3 className="text-2xl sm:text-3xl font-black mt-2 sm:mt-3">Account</h3>
            <p className="text-gray-500 text-sm sm:text-base">Manage your SmartCook profile</p>
          </div>
        </div>
      </div>
    </div>
  );
}
