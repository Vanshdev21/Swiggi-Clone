import { restaurants } from "../utils/constants";
import RestaurantCard, { vegRestaurantCard } from "./RestaurantCard";
import { resList } from "../utils/mockData";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import useRestaurants from "../utils/useResturantCard";
import useOnlineStatus from "../utils/useOnlineStatus";

const Hero = () => {
  const [allRes, setAllRes, fetchData] = useRestaurants();

  const [searchText, setsearchText] = useState("");

  const onlineStatus = useOnlineStatus();

  const VegRestaurantCard = vegRestaurantCard(RestaurantCard);

  console.log(allRes);

  if (!onlineStatus) {
    return <h1>You are Offiline</h1>;
  }

  function onClickHighRated() {
    const newRes = allRes.filter(
      (restaurant) => restaurant.info.avgRating >= 4.2,
    );

    setAllRes(newRes);
  }

  async function onClickAllRes() {
    await fetchData();
  }

  if (allRes.length === 0) {
    return <Shimmer />;
  }

  return (
    <div className="bg-white min-h-screen w-full overflow-x-hidden">
      {/* Hero Section */}
      <div className="flex flex-col items-center pt-8 sm:pt-10 md:pt-12 pb-8 sm:pb-10 px-4">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-2 sm:mb-3">
          Find the best food near you 🍔
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-gray-500 text-center mb-5 sm:mb-6">
          Search for restaurants, cuisines and dishes
        </p>

        {/* Search + Filters */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 sm:gap-5 lg:gap-8 w-full max-w-4xl">
          {/* Search */}
          <div className="flex w-full lg:flex-1 h-11 sm:h-12">
            <input
              type="text"
              placeholder="Search for restaurant or food..."
              className="flex-1 min-w-0 border border-gray-300 rounded-l-lg px-3 sm:px-5 text-sm sm:text-base outline-none focus:border-orange-500"
              value={searchText}
              onChange={(e) => {
                if (e.target.value === "") {
                  onClickAllRes();
                }

                setsearchText(e.target.value);
              }}
            />

            <button
              onClick={() => {
                const newArr = allRes.filter((restaurant) =>
                  restaurant.info.name
                    .toLowerCase()
                    .includes(searchText.toLowerCase()),
                );

                if (newArr.length === 0) {
                  onClickAllRes();
                }

                setAllRes(newArr);
              }}
              className="bg-orange-500 text-white px-4 sm:px-6 md:px-8 rounded-r-lg text-sm sm:text-base font-semibold hover:bg-orange-600 transition whitespace-nowrap"
            >
              Search
            </button>
          </div>

          {/* Filter Buttons */}
          <div className="flex w-full lg:w-auto gap-3">
            <button
              onClick={onClickAllRes}
              className="flex-1 lg:flex-none bg-orange-500 text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-semibold hover:bg-orange-600 transition"
            >
              All
            </button>

            <button
              onClick={onClickHighRated}
              className="flex-1 lg:flex-none bg-orange-500 text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-semibold hover:bg-orange-600 transition whitespace-nowrap"
            >
              High Rated
            </button>
          </div>
        </div>
      </div>

      {/* Restaurant Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-5 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
            Restaurants Near You
          </h2>

          <span className="text-sm sm:text-base text-gray-500">
            {allRes.length} restaurants
          </span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
          {allRes.map((restaurant, i) =>
            restaurant.info.veg ? (
              <VegRestaurantCard
                key={restaurant.info.id - i}
                restaurant={restaurant.info}
              />
            ) : (
              <RestaurantCard
                key={restaurant.info.id - i}
                restaurant={restaurant.info}
              />
            ),
          )}
        </div>
      </div>
    </div>
  );
};

export default Hero;
