import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FoodItems from "../components/FoodItems";
import RestaurantHeader from "../components/RestaurantHeader";
import Offer from "../components/Offer";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
  const [searchText, setSearchText] = useState("");

  const { name } = useParams();

  const recipes = useRestaurantMenu();

  if (recipes.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-xl font-semibold text-orange-500">
          Loading menu...
        </h1>
      </div>
    );
  }

  // Search
  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  // Group recipes by cuisine
  const categories = filteredRecipes.reduce((acc, recipe) => {
    const category = recipe.cuisine || "Popular";

    if (!acc[category]) {
      acc[category] = [];
    }

    acc[category].push(recipe);

    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* ================= RESTAURANT HEADER ================= */}

      <RestaurantHeader name={name} />

      {/* ================= OFFERS ================= */}
      <Offer />
      {/* ================= MENU ================= */}

      <main className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Search */}

        <div className="sticky top-2 z-20 bg-white border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-3 mb-6 shadow-sm">
          <span className="text-gray-400">🔍</span>

          <input
            type="text"
            placeholder="Search for dishes..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="flex-1 min-w-0 outline-none text-sm sm:text-base"
          />

          {searchText && (
            <button
              onClick={() => setSearchText("")}
              className="text-gray-400 hover:text-gray-700"
            >
              ✕
            </button>
          )}
        </div>

        {/* Categories */}

        <div className="space-y-5">
          {Object.entries(categories).map(([category, items]) => (
            <section
              key={category}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100"
            >
              {/* Category Header */}

              <div className="px-4 sm:px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">
                  {category}
                </h2>

                <span className="text-sm text-gray-400">
                  {items.length} items
                </span>
              </div>

              {/* Food Items */}

              <div>
                {items.map((item) => (
                  <FoodItems key={item.id} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* No Results */}

        {filteredRecipes.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl">🍽️</div>

            <h2 className="text-xl font-bold text-gray-800 mt-4">
              No dishes found
            </h2>

            <p className="text-gray-500 mt-2">
              Try searching for something else.
            </p>
          </div>
        )}
      </main>

      {/* ================= CART ================= */}

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div>
            <p className="font-bold text-gray-800">0 Items</p>

            <p className="text-xs text-gray-500">Add items to your cart</p>
          </div>

          <button className="bg-orange-500 text-white px-6 sm:px-10 py-3 rounded-xl font-bold hover:bg-orange-600 transition">
            View Cart →
          </button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantMenu;
