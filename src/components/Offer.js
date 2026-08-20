import React from "react";

const Offer = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-5">
      <div className="flex gap-3 overflow-x-auto pb-2">
        <div className="min-w-[220px] bg-white border border-gray-200 rounded-xl p-4">
          <p className="font-bold text-gray-800">🎁 20% OFF</p>

          <p className="text-xs text-gray-500 mt-1">Use code FOOD20</p>
        </div>

        <div className="min-w-[220px] bg-white border border-gray-200 rounded-xl p-4">
          <p className="font-bold text-gray-800">💳 ₹125 OFF</p>

          <p className="text-xs text-gray-500 mt-1">On orders above ₹499</p>
        </div>

        <div className="min-w-[220px] bg-white border border-gray-200 rounded-xl p-4">
          <p className="font-bold text-gray-800">⚡ Free Delivery</p>

          <p className="text-xs text-gray-500 mt-1">On orders above ₹299</p>
        </div>
      </div>
    </section>
  );
};

export default Offer;
