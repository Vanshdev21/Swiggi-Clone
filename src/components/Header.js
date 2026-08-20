import React, { useEffect, useState } from "react";
import { logo } from "../utils/constants";
import About from "../page/About";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = () => {
  const [authBtn, setAuthBtn] = useState("Login");

  const onlineStatus = useOnlineStatus();

  return (
    <header className="flex items-center justify-between px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-white shadow-md">
      {/* Logo */}
      <Link to="/">
        <div id="logo-container" className="shrink-0">
          <img
            src={logo}
            alt="Food Delivery Logo"
            className="w-24 h-16 sm:w-32 sm:h-20 md:w-40 md:h-24 lg:w-46 lg:h-26 object-cover rounded-full"
          />
        </div>
      </Link>
      {/* Navigation */}
      <div
        id="links-container"
        className="flex items-center gap-3 sm:gap-5 md:gap-8 lg:gap-12 xl:gap-18 ml-3 sm:ml-6 md:ml-8 overflow-x-auto whitespace-nowrap"
      >
        <p className="text-sm sm:text-base text-gray-700 font-medium cursor-pointer hover:text-orange-500 transition">
          Online Status: {onlineStatus ? "🟢 Online" : "🔴 Offline"}
        </p>
        <Link to="/">
          <p className="text-sm sm:text-base text-gray-700 font-medium cursor-pointer hover:text-orange-500 transition">
            Home
          </p>
        </Link>

        <Link to="/about">
          <p className="text-sm sm:text-base text-gray-700 font-medium cursor-pointer hover:text-orange-500 transition">
            About Us
          </p>
        </Link>

        <p className="text-sm sm:text-base text-gray-700 font-medium cursor-pointer hover:text-orange-500 transition">
          Cart
        </p>

        <Link to="/contact">
          <p className="text-sm sm:text-base text-gray-700 font-medium cursor-pointer hover:text-orange-500 transition">
            Contact Us
          </p>
        </Link>

        <button
          onClick={() => {
            authBtn === "Login" ? setAuthBtn("Logout") : setAuthBtn("Login");
          }}
          className="shrink-0 bg-orange-500 text-white px-4 sm:px-5 md:px-7 lg:px-8 py-2 rounded-lg font-semibold text-sm sm:text-base hover:bg-orange-600 transition"
        >
          {authBtn}
        </button>
      </div>
    </header>
  );
};

export default Header;
