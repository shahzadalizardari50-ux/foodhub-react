
import { useState } from "react";
import foods from "../../data/foods";

function Products() {
  const [search, setSearch] = useState("");

  const filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div>

      <h1 className="text-4xl font-bold mb-2">
        Manage Products
      </h1>

      <p className="text-gray-400 mb-6">
        View and search FoodHub products.
      </p>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full md:w-96 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 mb-6 outline-none focus:border-orange-500"
      />

      <div className="bg-gray-800 rounded-xl overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-900 text-orange-400">
            <tr>
              <th className="p-4">Image</th>
              <th className="p-4">Product</th>
              <th className="p-4">Price</th>
              <th className="p-4">Description</th>
            </tr>
          </thead>

          <tbody>

            {filteredFoods.map(food => (
              <tr
                key={food.id}
                className="border-b border-gray-700 hover:bg-gray-700"
              >
                <td className="p-4">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                </td>

                <td className="p-4 font-semibold">
                  {food.name}
                </td>

                <td className="p-4 text-orange-400 whitespace-nowrap">
                  Rs. {food.price}
                </td>

                <td className="p-4 text-gray-400">
                  {food.description}
                </td>
              </tr>
            ))}

            {filteredFoods.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center p-8">
                  No products found.
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>

      <p className="text-gray-400 mt-4">
        Total matching products: {filteredFoods.length}
      </p>

    </div>
  );
}

export default Products;
