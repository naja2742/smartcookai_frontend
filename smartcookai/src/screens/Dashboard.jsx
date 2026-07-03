import { motion } from "framer-motion";
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
  Search,
  Bell,
  Plus,
} from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "₹24,580",
    change: "+12.5%",
    positive: true,
    icon: DollarSign,
  },
  {
    title: "Orders",
    value: "1,248",
    change: "+8.2%",
    positive: true,
    icon: ShoppingCart,
  },
  {
    title: "Products",
    value: "148",
    change: "-2.4%",
    positive: false,
    icon: Package,
  },
  {
    title: "Customers",
    value: "4,892",
    change: "+18.1%",
    positive: true,
    icon: Users,
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto p-5 flex justify-between">

          <div>
            <h1 className="text-3xl font-bold">Order Dashboard</h1>
          </div>

          <div className="flex gap-3">
            <input className="border border-gray-200 px-3 rounded-xl focus:outline-none focus:border-red-500" placeholder="Search" />
            <button className="p-2 border border-gray-200 rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors">
              <Bell />
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 rounded-xl flex items-center gap-2 transition-colors">
              <Plus size={18} />
              New Order
            </button>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-gray-500 text-sm">{s.title}</p>
            <h2 className="text-3xl font-bold text-gray-900">{s.value}</h2>

            <div className={s.positive ? "text-green-600" : "text-red-600"}>
              {s.positive ? <TrendingUp /> : <TrendingDown />}
              {s.change}
            </div>
          </motion.div>
        ))}
      </div>

      {/* TABLE (STATIC SAMPLE) */}
      <div className="max-w-7xl mx-auto p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
        <h2 className="text-xl font-bold mb-4">Recent Orders</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-gray-600 font-semibold">Order</th>
              <th className="text-left py-3 px-4 text-gray-600 font-semibold">Customer</th>
              <th className="text-left py-3 px-4 text-gray-600 font-semibold">Total</th>
              <th className="text-left py-3 px-4 text-gray-600 font-semibold">Status</th>
            </tr>
          </thead>

          <tbody>
            {[
              { id: "#ORD-1001", name: "Arjun", total: "₹42.50", status: "Delivered" },
              { id: "#ORD-1002", name: "Aisha", total: "₹18.99", status: "Pending" },
            ].map((o, i) => (
              <tr key={i} className="border-b border-gray-100">
                <td className="py-3 px-4">{o.id}</td>
                <td className="py-3 px-4">{o.name}</td>
                <td className="py-3 px-4 font-semibold">{o.total}</td>
                <td className="py-3 px-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    o.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}