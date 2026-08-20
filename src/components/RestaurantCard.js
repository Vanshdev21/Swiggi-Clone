import React from "react";
import { CDN_IMG_URL } from "../utils/constants";
import { Link } from "react-router-dom";

const RestaurantCard = ({ restaurant }) => {
  const imageUrl = CDN_IMG_URL + `${restaurant.cloudinaryImageId}`;

  return (
    <Link to={"/restaurants/" + restaurant.name}>
      <div className="group cursor-pointer w-full min-w-0">
        {/* Image */}
        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl">
          <img
            src={imageUrl}
            alt={restaurant.name}
            className="w-full h-40 sm:h-44 md:h-48 lg:h-52 object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {/* Discount */}
          {restaurant.aggregatedDiscountInfoV2?.header && (
            <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3">
              <span className="bg-white/95 px-2 py-1 sm:px-3 sm:py-1 rounded-md text-xs sm:text-sm font-bold text-orange-600">
                {restaurant.aggregatedDiscountInfoV2.header}
              </span>
            </div>
          )}
        </div>

        {/* Restaurant Details */}
        <div className="pt-2 sm:pt-3 px-0.5 sm:px-1">
          {/* Name */}
          <h3 className="text-base sm:text-lg font-bold text-gray-800 truncate">
            {restaurant.name}
          </h3>

          {/* Rating + Delivery */}
          <div className="flex items-center gap-1.5 sm:gap-2 mt-1">
            <span className="bg-green-600 text-white text-xs sm:text-sm font-semibold px-1.5 sm:px-2 py-0.5 rounded">
              ★ {restaurant.avgRating}
            </span>

            <span className="text-xs sm:text-sm font-medium text-gray-700 truncate">
              • {restaurant.sla.deliveryTime} mins
            </span>
          </div>

          {/* Cuisine */}
          <p className="text-gray-500 text-xs sm:text-sm mt-1 truncate">
            {restaurant.cuisines?.join(", ")}
          </p>

          {/* Cost */}
          <p className="text-gray-500 text-xs sm:text-sm mt-1 truncate">
            {restaurant.costForTwoString}
          </p>

          {/* Location */}
          <p className="text-gray-400 text-xs sm:text-sm mt-1 truncate">
            {restaurant.locality}
          </p>
        </div>
      </div>
    </Link>
  );
};

export const vegRestaurantCard = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="relative">
        {/* Veg Label */}
        <div className="absolute top-2 left-2 z-10">
          <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            Veg 🟢
          </span>
        </div>

        {/* Original Restaurant Card */}
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
