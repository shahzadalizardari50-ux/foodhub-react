import FoodCard from "./FoodCard";

function MenuList({ foods }) {

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">

      {foods.length === 0 ? (

        <p className="text-white text-center col-span-full">
          No Foods Found
        </p>

      ) : (

        foods.map(food => (
          <FoodCard
            key={food.id}
            food={food}
          />
        ))

      )}

    </div>
  );
}

export default MenuList;