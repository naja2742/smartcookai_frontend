import { Plus, Clock, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import { memo } from 'react'

export const RecipeCard = memo(function RecipeCard({ recipe, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="bg-white rounded-3xl overflow-hidden shadow-sm cursor-pointer hover:shadow-lg transition-shadow"
    >
      <img
        src={recipe.image}
        className="w-full h-60 object-cover"
      />

      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-red-600 mb-2">
          <Clock size={16} />
          {recipe.time}
        </div>

        <h3 className="text-xl font-bold mb-2">
          {recipe.title}
        </h3>
              <p className="text-gray-500 text-sm mb-4">
          {recipe.description}
        </p>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={16} fill="currentColor" />
            4.9
          </div>

          <button className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors">
            <Plus />
          </button>
        </div>
      </div>
    </motion.div>
  )
})

export const ProductCard = memo(function ProductCard({ ingredient, onAdd }) {
  return (
    <div className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-lg transition-shadow">
      <img
        src={ingredient.image}
        className="w-full h-48 object-cover rounded-2xl"
      />

      <div className="mt-4">
        <h3 className="font-bold text-lg">
          {ingredient.name}
        </h3>
  <p className="text-gray-500 text-sm mb-3">
          {ingredient.amount}
        </p>

        <div className="flex justify-between items-center">
          <span className="font-bold text-lg">
            ₹{ingredient.price}
          </span>
                <button
            onClick={onAdd}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl transition-colors"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  )
})
