
function PageLoader() {
  return (
    <div
      role="status"
      className="min-h-[75vh] bg-gray-950 text-white flex flex-col items-center justify-center"
    >
      <div
        aria-hidden="true"
        className="w-16 h-16 border-4 border-gray-700 border-t-orange-500 rounded-full motion-safe:animate-spin"
      ></div>

      <h2 className="text-3xl font-bold text-orange-500 mt-6">
        FoodHub
      </h2>

      <p className="text-gray-400 mt-3">
        Loading page...
      </p>

      <p className="text-gray-500 text-sm mt-2">
        Please wait a moment
      </p>
    </div>
  );
}

export default PageLoader;
