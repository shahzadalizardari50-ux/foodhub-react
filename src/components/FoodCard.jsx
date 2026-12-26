
import { Link } from "react-router";
import useCart from "../hooks/useCart";
import Button from "./ui/Button";
import Card from "./ui/Card";

function FoodCard({ food }) {
  const { addToCart } = useCart();

  return (
    <Card
      padding={false}
      className="hover:shadow-orange-500/20 transition duration-300 flex flex-col"
    >
      <img
        src={food.image}
        alt={food.name}
        loading="lazy"
        className="w-full h-52 object-cover object-center"
      />

      <div className="p-5 flex flex-col flex-1">
        <h2 className="text-2xl font-bold text-white">
          {food.name}
        </h2>

        <p className="text-gray-400 mt-2">
          {food.description}
        </p>

        <p className="text-orange-500 text-xl font-bold mt-3">
          Rs. {food.price}
        </p>

        <div className="flex flex-wrap gap-3 mt-auto pt-5">
          <Button
            variant="primary"
            onClick={() => addToCart(food)}
            className="flex-1"
          >
            Add to Cart
          </Button>

          <Link
            to={`/food/${food.id}`}
            className="flex-1 text-center border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-4 py-2 rounded-lg transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </Card>
  );
}

export default FoodCard;
