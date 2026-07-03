import { ChefHat, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing({ recipes = [], setScreen, setSelectedRecipe, onAddToCart }) {
  const featuredRecipe = recipes[0];

  return (
    <div className="bg-[#fafafa] min-h-screen">
      <section className="py-12 md:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-semibold">
              Premium Food Delivery
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mt-6 text-gray-900">
              Fresh Food
              <br />
              <span className="text-red-600">Delivered Fast</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-gray-500 leading-relaxed max-w-xl">
              Order premium ingredients, explore AI-powered recipes, and enjoy a
              seamless white-and-red delivery experience.
            </p>

            <div className="flex gap-3 sm:gap-4 mt-8 sm:mt-10 flex-wrap">
              <button
                onClick={() => setScreen("store")}
                className="bg-red-600 hover:bg-red-700 transition-colors text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold shadow-lg flex items-center gap-2"
                aria-label="Order now - go to store"
              >
                Order Now
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => {
                  if (featuredRecipe) {
                    setSelectedRecipe(featuredRecipe);
                    setScreen("recipe");
                  }
                }}
                className="border border-gray-300 hover:bg-white transition-colors px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold"
                aria-label="Explore recipes"
              >
                Explore Recipes
              </button>
            </div>

            <div className="flex gap-6 sm:gap-10 mt-10 sm:mt-14 flex-wrap">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold">10K+</h2>
                <p className="text-gray-500 mt-1">Recipes</p>
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold">4.9</h2>
                <div className="flex items-center gap-1 mt-1 text-yellow-500">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold">50K+</h2>
                <p className="text-gray-500 mt-1">Happy Customers</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src={featuredRecipe?.image || "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop"}
              alt="Featured food"
              className="rounded-[30px] sm:rounded-[40px] shadow-2xl w-full h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] object-cover"
            />

            {featuredRecipe && (
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 bg-white p-4 sm:p-5 rounded-2xl sm:rounded-3xl shadow-xl w-56 sm:w-64 border border-gray-100">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-red-100 flex items-center justify-center text-red-600">
                    <ChefHat size={24} sm:size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg">{featuredRecipe.title}</h4>
                    <p className="text-gray-500 text-xs sm:text-sm">{featuredRecipe.time}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedRecipe(featuredRecipe);
                    onAddToCart(featuredRecipe);
                  }}
                  className="w-full mt-3 sm:mt-4 bg-red-600 text-white py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-semibold hover:bg-red-700 transition-colors"
                  aria-label={`Add ingredients for ${featuredRecipe?.title}`}
                >
                  Add Ingredients
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
