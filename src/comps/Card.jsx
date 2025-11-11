// Card.jsx
import { Star, ShoppingCart } from "lucide-react";

export default function Card({ product }) {
  const rating = product.rating?.rate || 0;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-blue-100 dark:border-gray-800 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 dark:hover:border-blue-600">
      <div className="relative w-full h-60 flex items-center justify-center bg-gradient-to-tr from-blue-100 to-white dark:from-gray-800 dark:to-gray-700">
        <img
          src={product.image}
          alt={product.title}
          className="object-contain w-40 h-40 transition-transform duration-300 hover:scale-110"
        />
      </div>

      <div className="p-5 flex flex-col justify-between h-52">
        <h2 className="font-semibold text-gray-800 dark:text-white text-md line-clamp-2 mb-1">
          {product.title}
        </h2>
        <p className="text-sm text-blue-600 dark:text-blue-400 capitalize mb-3">
          {product.category}
        </p>

        <div className="flex items-center text-yellow-500 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              fill={i < Math.round(rating) ? "currentColor" : "none"}
              strokeWidth={1.5}
              className="mr-0.5"
            />
          ))}
          <span className="text-gray-600 dark:text-gray-400 text-sm ml-2">
            {rating.toFixed(1)}
          </span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
            ${product.price}
          </span>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 active:scale-95 transition-all duration-200 shadow-sm">
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
