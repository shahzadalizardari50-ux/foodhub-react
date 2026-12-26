
import Card from "../../components/ui/Card";

function Overview() {
  const stats = [
    {
      id: 1,
      title: "Total Products",
      value: 6,
      icon: "🍕"
    },
    {
      id: 2,
      title: "Total Orders",
      value: 24,
      icon: "📦"
    },
    {
      id: 3,
      title: "Total Users",
      value: 15,
      icon: "👥"
    },
    {
      id: 4,
      title: "Total Revenue",
      value: "Rs. 18,500",
      icon: "💰"
    }
  ];

  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold text-orange-500 mb-3">
        Dashboard Overview
      </h1>

      <p className="text-gray-400 mb-8">
        Welcome Admin! Here is your FoodHub business overview.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map(stat => (
          <Card
            key={stat.id}
            className="border border-gray-700 hover:border-orange-500 transition"
          >
            <div className="text-4xl mb-4">
              {stat.icon}
            </div>

            <h2 className="text-gray-400 font-medium mb-2">
              {stat.title}
            </h2>

            <p className="text-3xl font-bold text-white">
              {stat.value}
            </p>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <Card className="border border-gray-700">
          <h2 className="text-2xl font-bold text-orange-500 mb-3">
            Welcome to FoodHub Admin
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Manage your products, customer orders and users
            using the Admin Dashboard.
          </p>

          <p className="text-gray-500 text-sm mt-4">
            These are demonstration statistics. Real-time
            business data will be connected when we implement
            Node.js, Express.js and MongoDB.
          </p>
        </Card>
      </div>
    </div>
  );
}

export default Overview;
