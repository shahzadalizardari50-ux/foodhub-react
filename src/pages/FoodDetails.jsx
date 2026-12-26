import { useParams, useNavigate } from "react-router";
import useCart from "../hooks/useCart";
import foods from "../data/foods";

function FoodDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart();

  const food = foods.find(
    item => String(item.id) === id
  );

  if (!food) {
    return (
      <div className="min-h-screen bg-gray-950 text-white text-center p-10">

        <h1 className="text-3xl font-bold">
          Food Not Found
        </h1>

        <button
          onClick={() => navigate("/menu")}
          className="mt-5 bg-orange-500 px-5 py-3 rounded-lg"
        >
          Back to Menu
        </button>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 md:p-12">

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

        <img
          src={food.image}
          alt={food.name}
          className="w-full h-96 object-cover rounded-xl"
        />

        <div className="flex flex-col justify-center">

          <h1 className="text-4xl font-bold">
            {food.name}
          </h1>

          <p className="text-gray-400 text-lg mt-4">
            {food.description}
          </p>

          <p className="text-orange-500 text-3xl font-bold mt-5">
            Rs. {food.price}
          </p>

          <button
            onClick={() => addToCart(food)}
            className="bg-orange-500 hover:bg-orange-600 mt-6 py-3 rounded-lg font-bold"
          >
            Add to Cart
          </button>

          <button
            onClick={() => navigate("/menu")}
            className="border border-orange-500 text-orange-500 mt-4 py-3 rounded-lg"
          >
            Back to Menu
          </button>

        </div>

      </div>

    </div>
  );
}

export default FoodDetails;