import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Flame,
  Users,
  ChefHat,
  Play,
  ShoppingCart,
  Star,
  Heart,
  Share2,
  ShieldCheck,
  CheckCircle2,
  Info,
} from "lucide-react";

export default function RecipeDetail({ recipe, setScreen, onAddToCart }) {
  const totalPrice = recipe.ingredients?.reduce(
    (acc, item) => acc + (item.price || 0),
    0
  ) || 0;

  const handleAddToCartClick = () => {
    if (onAddToCart) {
      onAddToCart(recipe);
    }
  };

  const handleStartCooking = () => {
    setScreen("cooking");
  };

  const steps = recipe.steps || recipe.preparationSteps || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO SECTION */}
      <section className="relative h-[70vh] overflow-hidden">
        {/* IMAGE */}
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

        {/* TOP BAR */}
        <div className="absolute top-0 left-0 right-0 z-20 p-6 flex justify-between items-center">
          <button 
            onClick={() => setScreen("landing")}
            className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:scale-110 transition-all"
          >
            <ArrowLeft size={22} />
          </button>

          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:text-red-400 transition-all">
              <Heart size={22} />
            </button>

            <button className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:text-red-400 transition-all">
              <Share2 size={22} />
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="max-w-7xl mx-auto px-5 pb-14">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* TAGS */}
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-red-600 text-white text-sm font-bold">
                  Featured Recipe
                </span>

                <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur text-white text-sm font-semibold flex items-center gap-2">
                  <Flame size={15} className="text-red-400" />
                  Spice Level: {recipe.spiceLevel || 2}/3
                </span>
              </div>

              {/* TITLE */}
              <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
                {recipe.title}
              </h1>

              {/* INFO */}
              <div className="flex flex-wrap items-center gap-8 text-white/90">
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-red-400" />
                  <span className="font-semibold">{recipe.time || "45 mins"}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Users size={20} className="text-red-400" />
                  <span className="font-semibold">4 Servings</span>
                </div>

                <div className="flex items-center gap-2">
                  <ChefHat size={20} className="text-red-400" />
                  <span className="font-semibold">
                    {recipe.difficulty || "Intermediate"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Star
                    size={20}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  <span className="font-semibold">
                    4.9 (2K Reviews)
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-16">
            {/* ABOUT */}
            <div className="space-y-6">
              <h2 className="text-3xl font-black flex items-center gap-3">
                <Info size={28} className="text-red-600" />
                About This Recipe
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed">
                {recipe.description}
              </p>
            </div>

            {/* STEPS */}
            <div className="space-y-10">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black">
                  Preparation Steps
                </h2>

                <span className="px-4 py-2 bg-gray-100 rounded-xl text-sm font-bold text-gray-500">
                  {steps.length} Steps
                </span>
              </div>

              <div className="space-y-10 relative before:absolute before:left-5 before:top-5 before:bottom-5 before:w-1 before:bg-red-200">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex gap-8 relative"
                  >
                    {/* NUMBER */}
                    <div className="relative z-10 w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center font-bold shadow-lg">
                      {index + 1}
                    </div>

                    {/* CONTENT */}
                    <div className="flex-1 bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        Step {index + 1}
                      </h3>

                      <p className="text-gray-600 leading-relaxed">
                        {step}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-8">
            <div className="sticky top-24 space-y-8">
              {/* INGREDIENTS */}
              <div className="bg-white border border-gray-100 rounded-[35px] p-8 shadow-sm space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black">
                    Ingredients
                  </h3>

                  <button className="text-red-600 text-sm font-bold">
                    Clear All
                  </button>
                </div>

                {/* LIST */}
                <div className="space-y-4">
                  {recipe.ingredients?.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 hover:border-red-200 bg-gray-50 transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-white">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div>
                          <h4 className="font-bold text-gray-900">
                            {item.name}
                          </h4>

                          <p className="text-sm text-gray-500">
                            {item.amount}
                          </p>
                        </div>
                      </div>

                      <CheckCircle2 className="text-red-600 opacity-0 group-hover:opacity-100 transition-all" />
                    </div>
                  ))}
                </div>

                {/* TOTAL */}
                <div className="pt-5 border-t border-gray-100 space-y-4">
                  <div className="flex items-center justify-between text-lg font-bold">
                    <span>Total Price</span>

                    <span className="text-red-600">
                      ₹{totalPrice.toFixed(2)}
                    </span>
                  </div>

                  {/* BUTTONS */}
                  <button
                    onClick={handleAddToCartClick}
                    className="w-full h-14 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold flex items-center justify-center gap-3 transition-all shadow-lg"
                  >
                    <ShoppingCart size={22} />
                    Get All Ingredients
                  </button>

                  <button 
                    onClick={handleStartCooking}
                    className="w-full h-14 rounded-2xl bg-gray-900 hover:bg-gray-800 text-white font-bold flex items-center justify-center gap-3 transition-all"
                  >
                    <Play size={20} fill="currentColor" />
                    Start Guided Cooking
                  </button>
                </div>
              </div>

              {/* CERTIFIED CARD */}
              <div className="bg-red-50 border border-red-100 rounded-3xl p-6 flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck size={24} />
                </div>

                <div>
                  <h4 className="font-bold text-red-600">
                    SMARTCOOK Certified
                  </h4>

                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                    This recipe has been quality tested and approved
                    by our culinary experts for premium cooking
                    experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}