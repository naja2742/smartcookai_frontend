import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, ShoppingCart } from "lucide-react";
import { mediaUrl } from "../api/services";

function ProductCard({ product, onAdd }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow"
    >
      <img
        src={mediaUrl(product.image) || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600"}
        className="w-full h-56 object-cover"
        alt={product.name}
      />

      <div className="p-5 space-y-3">
        <p className="text-xs text-red-600 font-bold uppercase tracking-wide">
          {product.category?.name || product.category || "Fresh"}
        </p>

        <h3 className="font-bold text-lg text-gray-900">{product.name}</h3>

        <p className="text-gray-500 text-sm line-clamp-2">
          {product.description || "Premium quality ingredients delivered fast."}
        </p>

        <div className="flex justify-between items-center pt-2">
          <p className="text-xl font-bold text-gray-900">₹{product.price}</p>

          <button
            onClick={() => onAdd(product)}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-semibold"
          >
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Store({ products = [], loading = false, onAddIngredient }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-red-50 via-white to-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 py-12 sm:py-16 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900">
            Premium <span className="text-red-600">Food Store</span>
          </h1>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Fresh ingredients and chef-quality products delivered to your door.
          </p>

          <div className="mt-6 sm:mt-8 relative max-w-xl mx-auto px-4">
            <Search className="absolute left-10 sm:left-12 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full border border-gray-200 rounded-2xl pl-12 sm:pl-12 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
              placeholder="Search products..."
              aria-label="Search products"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-5 py-8 sm:py-10">
        <div className="mb-6 flex items-center gap-2 text-red-600 font-bold">
          <Filter size={18} />
          Products
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="h-72 sm:h-80 bg-gray-100 rounded-2xl sm:rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 sm:py-20 bg-gray-50 rounded-2xl sm:rounded-3xl px-4">
            <h2 className="text-xl font-bold mb-2">No products found</h2>
            <p className="text-gray-500">Try a different search or check back later.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={onAddIngredient}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
