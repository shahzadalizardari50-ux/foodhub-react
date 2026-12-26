function Hero() {
  return (
    <section className="bg-gray-900 py-20 flex flex-col justify-center items-center px-6 text-center">

      <h1 className="text-4xl md:text-6xl font-bold text-white">
        Delicious Food
      </h1>

      <p className="text-gray-300 text-lg mt-4">
        Fresh food delivered to your doorstep.
      </p>

      <button className="bg-orange-500 text-white px-6 py-3 mt-6 rounded-lg hover:bg-orange-600">
        Explore Menu
      </button>

    </section>
  );
}

export default Hero;