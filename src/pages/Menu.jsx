import { useState } from "react";
import MenuList from "../components/MenuList";
import foods from "../data/foods";

function Menu() {

  const [search, setSearch] = useState("");

  const filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(
      search.toLowerCase().trim()
    )
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">

      <h1 className="text-4xl font-bold text-center text-orange-500 mb-8">
        Our Food Menu
      </h1>

      <div className="max-w-xl mx-auto mb-8">

        <input
          type="text"
          placeholder="Search food..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-gray-800 p-4 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
        />

      </div>

      <MenuList foods={filteredFoods} />

    </div>
  );
}

export default Menu;