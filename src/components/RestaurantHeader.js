import React from "react";

const RestaurantHeader = ({ name }) => {
  return (
    <section className="bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Breadcrumb */}
        <p className="text-xs sm:text-sm text-gray-400 mb-5">
          Home / Restaurants / {name}
        </p>

        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
          {/* Restaurant Information */}
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
              {name} 🍽️
            </h1>

            <p className="text-gray-500 mt-2">
              Indian • North Indian • Continental
            </p>

            <p className="text-gray-400 text-sm mt-2">📍 New Delhi, India</p>
          </div>

          {/* Rating */}
          <div className="border border-gray-200 rounded-xl p-4 w-fit">
            <div className="flex items-center gap-2">
              <span className="bg-green-600 text-white px-2 py-1 rounded-md text-sm font-bold">
                ★ 4.5
              </span>

              <span className="text-gray-500 text-sm">10K+ ratings</span>
            </div>

            <div className="border-t border-gray-200 mt-3 pt-3">
              <p className="text-sm text-gray-500">🕐 25-30 mins</p>

              <p className="text-sm text-gray-500 mt-1">💰 ₹400 for two</p>
            </div>
          </div>
        </div>

        {/* Restaurant Details */}

        <div className="border-t border-gray-200 mt-6 pt-5 flex flex-wrap gap-4 text-sm text-gray-600">
          <span>🚚 25-30 mins</span>

          <span>💰 ₹400 for two</span>

          <span className="text-green-600 font-medium">
            🟢 Fresh Ingredients
          </span>
        </div>
      </div>
    </section>
  );
};

export default RestaurantHeader;
