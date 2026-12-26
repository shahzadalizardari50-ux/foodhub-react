import { Link } from "react-router";
import useCart from "../hooks/useCart";

function Cart() {

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    totalQuantity,
    totalPrice
  } = useCart();

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6 md:p-10">

      <h1 className="text-4xl font-bold text-orange-500 mb-8">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (

        <div className="text-center py-20">

          <h2 className="text-2xl font-bold">
            Your cart is empty
          </h2>

          <Link
            to="/menu"
            className="inline-block mt-5 bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg"
          >
            Explore Menu
          </Link>

        </div>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 space-y-4">

            {cart.map(food => (

              <div
                key={food.id}
                className="bg-gray-800 rounded-xl p-4 flex flex-wrap items-center gap-5"
              >

                <img
                  src={food.image}
                  alt={food.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />

                <div className="flex-1">

                  <h2 className="text-xl font-bold">
                    {food.name}
                  </h2>

                  <p className="text-orange-500">
                    Rs. {food.price}
                  </p>

                  <p className="text-gray-400 mt-1">
                    Subtotal: Rs. {food.price * food.quantity}
                  </p>

                </div>

                <div className="flex items-center gap-3">

                  <button
                    onClick={() => decreaseQuantity(food.id)}
                    disabled={food.quantity <= 1}
                    className="bg-gray-700 px-3 py-2 rounded disabled:opacity-40"
                  >
                    -
                  </button>

                  <span>{food.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(food.id)}
                    className="bg-orange-500 px-3 py-2 rounded"
                  >
                    +
                  </button>

                </div>

                <button
                  onClick={() => removeFromCart(food.id)}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

          <div className="bg-gray-800 p-6 rounded-xl h-fit">

            <h2 className="text-2xl font-bold mb-5">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">
              <span>Total Items</span>
              <span>{totalQuantity}</span>
            </div>

            <div className="flex justify-between border-t border-gray-600 pt-4">

              <span className="text-xl font-bold">
                Total Price
              </span>

              <span className="text-xl font-bold text-orange-500">
                Rs. {totalPrice}
              </span>

            </div>

            <button
              onClick={clearCart}
              className="w-full bg-red-600 hover:bg-red-700 mt-6 py-3 rounded-lg"
            >
              Clear Cart
            </button>

            <Link
              to="/menu"
              className="block text-center mt-4 text-orange-500"
            >
              Continue Shopping
            </Link>

          </div>

        </div>

      )}

    </div>
  );
}

export default Cart;