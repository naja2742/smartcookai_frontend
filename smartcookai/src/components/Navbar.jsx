import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  ChefHat,
  Menu,
  X,
  MessageSquare,
  Store,
  Users,
  User,
  Home,
  Clock3,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ currentScreen, setScreen, cartCount, requireAuth }) {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();

  const navLinks = [
    { label: "Home", screen: "landing", icon: Home },
    { label: "AI Chef", screen: "chat", icon: MessageSquare },
    { label: "Store", screen: "store", icon: Store },
    { label: "Community", screen: "community", icon: Users },
    { label: "Orders", screen: "orders", icon: Clock3 },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">

        {/* LOGO */}
        <div
          onClick={() => setScreen("landing")}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 bg-red-600 text-white flex items-center justify-center rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-105">
            <ChefHat
              size={22}
              className="transition-transform duration-500 group-hover:rotate-12"
            />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">
            SMARTCOOK <span className="text-red-600 font-black">AI</span>
          </h1>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          {navLinks.map((item) => {
            const isActive = currentScreen === item.screen;
            return (
              <button
                key={item.screen}
                onClick={() => {
                  if (item.screen === "orders") {
                    requireAuth ? requireAuth("orders") : setScreen("orders");
                  } else {
                    setScreen(item.screen);
                  }
                }}
                className={`relative py-2 text-sm transition-colors duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? "text-red-600 font-semibold"
                    : "text-gray-600 hover:text-red-600"
                }`}
              >
                <item.icon size={16} />
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* RIGHT SIDE DESKTOP */}
        <div className="hidden md:flex items-center gap-4">
          {/* CART */}
          <button
            onClick={() => setScreen("cart")}
            className="relative p-2.5 hover:bg-gray-100 rounded-xl transition-all duration-200"
          >
            <ShoppingCart
              size={22}
              className="text-gray-700 hover:text-red-600 transition-colors"
            />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                key={cartCount}
                className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center"
              >
                {cartCount > 99 ? "99+" : cartCount}
              </motion.span>
            )}
          </button>

          {/* DASHBOARD */}
          <button
            onClick={() => setScreen("dashboard")}
            className="px-4 py-2 text-sm border border-red-200 text-red-600 rounded-xl hover:bg-red-50 font-semibold"
          >
            Dashboard
          </button>

          {/* AUTH */}
          {isAuthenticated ? (
            <>
              <span className="text-sm text-gray-600 hidden lg:inline">
                {user?.email || user?.username}
              </span>
              <button
                onClick={async () => {
                  await logout();
                  setScreen("landing");
                }}
                className="px-4 py-2 text-sm border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 font-semibold flex items-center gap-2"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => setScreen("auth")}
              className="bg-red-600 hover:bg-red-700 text-white text-sm px-5 py-2.5 rounded-xl font-bold transition-all"
            >
              Sign In
            </button>
          )}

          {/* PROFILE */}
          <button
            onClick={() => setScreen("profile")}
            className="p-2.5 hover:bg-gray-100 rounded-xl transition-all duration-200"
          >
            <User
              size={22}
              className="text-gray-700 hover:text-red-600 transition-colors"
            />
          </button>
        </div>

        {/* MOBILE BUTTONS */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={() => setScreen("cart")}
            className="relative p-2 hover:bg-gray-100 rounded-xl"
          >
            <ShoppingCart size={22} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-gray-100 rounded-xl"
          >
            {isOpen ? (
              <X size={24} className="text-gray-800" />
            ) : (
              <Menu size={24} className="text-gray-800" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="p-4 space-y-2">
              {navLinks.map((item) => {
                const isActive = currentScreen === item.screen;
                return (
                  <button
                    key={item.screen}
                    onClick={() => {
                      if (item.screen === "orders") {
                        requireAuth ? requireAuth("orders") : setScreen("orders");
                      } else {
                        setScreen(item.screen);
                      }
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl ${
                      isActive
                        ? "bg-red-50 text-red-600 font-bold"
                        : "text-gray-600 hover:bg-gray-50 hover:text-red-600"
                    }`}
                  >
                    <item.icon size={18} />
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}

              <div className="h-px bg-gray-100 my-3" />

              <button
                onClick={() => {
                  setScreen("dashboard");
                  setIsOpen(false);
                }}
                className="w-full py-3 border border-red-200 text-red-600 rounded-xl font-semibold hover:bg-red-50"
              >
                Dashboard
              </button>

              {isAuthenticated ? (
                <button
                  onClick={async () => {
                    await logout();
                    setScreen("landing");
                    setIsOpen(false);
                  }}
                  className="w-full border border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50"
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => {
                    setScreen("auth");
                    setIsOpen(false);
                  }}
                  className="w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700"
                >
                  Sign In
                </button>
              )}

              <button
                onClick={() => {
                  setScreen("profile");
                  setIsOpen(false);
                }}
                className="w-full border border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50"
              >
                Profile
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}