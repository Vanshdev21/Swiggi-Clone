const Error = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl sm:text-9xl font-bold text-orange-500">
          404
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-4">
          Oops! Page not found 🍔
        </h1>

        <p className="text-gray-500 mt-3 max-w-md mx-auto">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <button
          onClick={() => window.history.back()}
          className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default Error;
