import CreaterCard from "../components/CreaterCard";

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-orange-50 px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            🍔 About Us
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Good Food.
            <span className="text-orange-500"> Great Moments.</span>
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-gray-600 text-base sm:text-lg leading-relaxed">
            We make discovering and ordering delicious food simple, fast, and
            enjoyable. From your favorite local restaurants to new places
            waiting to be discovered, we bring great food closer to you.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="bg-orange-500 rounded-3xl p-8 sm:p-12 text-white">
            <div className="text-7xl sm:text-8xl text-center mb-6">🍕</div>

            <h2 className="text-2xl sm:text-3xl font-bold text-center">
              Food brings people together
            </h2>

            <p className="text-orange-100 text-center mt-4 leading-relaxed">
              Whether it is a quick lunch, a family dinner, or a late-night
              craving, we're here to make every food experience better.
            </p>
          </div>

          <div>
            <p className="text-orange-500 font-semibold mb-2">OUR MISSION</p>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
              Making food discovery effortless
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              We believe ordering food should be easy and enjoyable. Our
              platform connects hungry customers with amazing restaurants,
              helping you discover something delicious with just a few clicks.
            </p>

            <p className="text-gray-600 mt-4 leading-relaxed">
              From searching for your favorite cuisine to finding highly-rated
              restaurants around you, everything is designed with simplicity in
              mind.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-orange-500 font-semibold mb-2">WHY CHOOSE US</p>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
              Everything you need
            </h2>

            <p className="text-gray-500 mt-3">
              A better way to discover your next favorite meal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center text-2xl mb-5">
                🔍
              </div>

              <h3 className="text-xl font-bold text-gray-800">
                Easy Discovery
              </h3>

              <p className="text-gray-500 mt-3 leading-relaxed">
                Find restaurants, cuisines, and dishes that match your cravings
                in seconds.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-2xl mb-5">
                ⭐
              </div>

              <h3 className="text-xl font-bold text-gray-800">Highly Rated</h3>

              <p className="text-gray-500 mt-3 leading-relaxed">
                Discover top-rated restaurants and make better food choices with
                confidence.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-2xl mb-5">
                ⚡
              </div>

              <h3 className="text-xl font-bold text-gray-800">Fast & Simple</h3>

              <p className="text-gray-500 mt-3 leading-relaxed">
                A clean and simple experience designed to get you from craving
                to food without unnecessary steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-orange-500">
              100+
            </h3>
            <p className="text-gray-500 mt-2">Restaurants</p>
          </div>

          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-orange-500">
              50+
            </h3>
            <p className="text-gray-500 mt-2">Cuisines</p>
          </div>

          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-orange-500">
              4.5★
            </h3>
            <p className="text-gray-500 mt-2">Average Rating</p>
          </div>

          <div>
            <h3 className="text-3xl sm:text-4xl font-bold text-orange-500">
              24/7
            </h3>
            <p className="text-gray-500 mt-2">Food Cravings</p>
          </div>
        </div>
      </section>

      {/* Creator */}
      <section className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-orange-500 font-semibold mb-2">
              MEET THE CREATOR
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
              Built with ❤️ and code
            </h2>

            <p className="text-gray-500 mt-3">
              A little bit about the developer behind this project.
            </p>
          </div>

          <CreaterCard />
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
        <div className="max-w-6xl mx-auto bg-orange-500 rounded-3xl px-6 py-10 sm:px-12 sm:py-14 text-center text-white">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            Ready to satisfy your cravings? 🍔
          </h2>

          <p className="text-orange-100 mt-3 max-w-xl mx-auto">
            Explore amazing restaurants and discover something delicious today.
          </p>

          <button className="mt-6 bg-white text-orange-500 px-7 py-3 rounded-lg font-semibold hover:bg-orange-50 transition">
            Explore Restaurants
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
