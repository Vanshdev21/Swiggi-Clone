import React from "react";

const FoodItems = ({ item }) => {
  return (
    <div
      key={item.id}
      className="p-4 sm:p-6 border-b border-gray-100 last:border-none flex gap-4 sm:gap-6"
    >
      {/* Details */}

      <div className="flex-1 min-w-0">
        {/* Veg Indicator */}

        <div className="mb-2">
          <span className="inline-flex items-center justify-center w-4 h-4 border-2 border-green-600 rounded-sm">
            <span className="w-1.5 h-1.5 bg-green-600 rounded-full" />
          </span>
        </div>

        {/* Name */}

        <h3 className="text-base sm:text-lg font-bold text-gray-800">
          {item.name}
        </h3>

        {/* Price */}

        <p className="font-semibold text-gray-800 mt-1">
          ₹{Math.floor(item.caloriesPerServing * 1.5)}
        </p>

        {/* Rating */}

        <div className="flex items-center gap-2 mt-2">
          <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">
            ★ {item.rating}
          </span>

          <span className="text-xs text-gray-400">
            {item.reviewCount || 100}+ ratings
          </span>
        </div>

        {/* Description */}

        <p className="text-sm text-gray-500 mt-2 leading-relaxed line-clamp-3">
          {item.instructions?.join(" ")}
        </p>

        {/* Tags */}

        <div className="flex flex-wrap gap-2 mt-3">
          {item.tags?.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Image */}

      <div className="relative w-28 sm:w-36 md:w-40 shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-28 sm:h-32 md:h-36 object-cover rounded-xl"
        />

        {/* ADD */}

        <button className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white border border-gray-200 shadow-md px-5 sm:px-7 py-2 rounded-lg font-bold text-sm text-green-600 hover:bg-green-50 transition">
          ADD
        </button>
      </div>
    </div>
  );
};

export default FoodItems;
