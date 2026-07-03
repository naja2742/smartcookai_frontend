import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ChefHat,
  Phone,
} from "lucide-react";
import { authService, extractApiError } from "../api/services";
import { useAuth } from "../context/AuthContext";

export default function Auth({ setScreen }) {
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await authService.login(email, password);
      // Use actual user data from backend response if available
      const userData = res.data.user || { email, username: email };
      login(res.data.access, res.data.refresh, userData);
      setScreen("landing");
    } catch (err) {
      setError(extractApiError(err) || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      setLoading(true);
      setError("");

      // Validate password match
      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      const response = await authService.register({
        username: name || email.split("@")[0],
        email,
        password,
        confirm_password: confirmPassword,
        phone,
        role: "customer",
      });

      setIsLogin(true);
      setError("");
      alert("Account created successfully. Please sign in.");
    } catch (err) {
      const message =
        extractApiError(err) || "Signup failed. Please check your details.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f5f2] flex items-center justify-center px-4 py-10 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[30px] shadow-xl border border-gray-100 p-6 sm:p-8"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-lg">
            <ChefHat size={30} />
          </div>

          <h1 className="text-3xl font-bold mt-4">
            Welcome to <span className="text-red-600">SmartCook AI</span>
          </h1>

          <p className="text-gray-500 text-sm mt-2 text-center">
            Sign in to order fresh food and track deliveries
          </p>
        </div>

        <div className="bg-[#f4efea] p-1 rounded-xl flex mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`w-1/2 py-2 rounded-lg font-semibold ${
              isLogin ? "bg-white shadow text-red-600" : "text-gray-500"
            }`}
          >
            Sign In
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className={`w-1/2 py-2 rounded-lg font-semibold ${
              !isLogin ? "bg-white shadow text-red-600" : "text-gray-500"
            }`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="text-sm font-medium text-gray-700">Full Name</label>
              <div className="mt-2 flex items-center border rounded-xl px-4 py-3 focus-within:border-red-500">
                <User size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full ml-3 outline-none bg-transparent"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          {!isLogin && (
            <div>
              <label className="text-sm font-medium text-gray-700">Phone</label>
              <div className="mt-2 flex items-center border rounded-xl px-4 py-3 focus-within:border-red-500">
                <Phone size={18} className="text-gray-400" />
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  className="w-full ml-3 outline-none bg-transparent"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <div className="mt-2 flex items-center border rounded-xl px-4 py-3 focus-within:border-red-500">
              <Mail size={18} className="text-gray-400" />
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full ml-3 outline-none bg-transparent"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <div className="mt-2 flex items-center border rounded-xl px-4 py-3 focus-within:border-red-500">
              <Lock size={18} className="text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                className="w-full ml-3 outline-none bg-transparent"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <EyeOff size={18} className="text-gray-400" />
                ) : (
                  <Eye size={18} className="text-gray-400" />
                )}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="text-sm font-medium text-gray-700">Confirm Password</label>
              <div className="mt-2 flex items-center border rounded-xl px-4 py-3 focus-within:border-red-500">
                <Lock size={18} className="text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm password"
                  className="w-full ml-3 outline-none bg-transparent"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>
          )}

          <button
            onClick={isLogin ? handleLogin : handleRegister}
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white py-3 rounded-xl font-semibold shadow-lg transition-all"
            aria-label={isLogin ? "Sign in to account" : "Create new account"}
          >
            {loading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-red-600 font-semibold ml-2"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
