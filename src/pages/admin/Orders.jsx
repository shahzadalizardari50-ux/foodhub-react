
import { useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([
    {
      id: 101,
      customer: "Ahmed",
      food: "Biryani",
      total: 500,
      status: "Pending"
    },
    {
      id: 102,
      customer: "Ali",
      food: "Pizza",
      total: 900,
      status: "Preparing"
    },
    {
      id: 103,
      customer: "Usman",
      food: "Zinger Burger",
      total: 450,
      status: "Delivered"
    }
  ]);

  function updateStatus(id, status) {
    setOrders(prev =>
      prev.map(order =>
        order.id === id
          ? { ...order, status }
          : order
      )
    );
  }

  return (
    <div>

      <h1 className="text-4xl font-bold mb-2">
        Manage Orders
      </h1>

      <p className="text-gray-400 mb-8">
        View orders and update their status.
      </p>

      <div className="bg-gray-800 rounded-xl overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-900 text-orange-400">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Food</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map(order => (
              <tr
                key={order.id}
                className="border-b border-gray-700"
              >
                <td className="p-4">#{order.id}</td>

                <td className="p-4">{order.customer}</td>

                <td className="p-4">{order.food}</td>

                <td className="p-4 whitespace-nowrap">
                  Rs. {order.total}
                </td>

                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={e =>
                      updateStatus(order.id, e.target.value)
                    }
                    className={`bg-gray-900 border border-gray-600 rounded-lg p-2 ${
                      order.status === "Delivered"
                        ? "text-green-400"
                        : order.status === "Pending"
                        ? "text-yellow-400"
                        : "text-blue-400"
                    }`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

      <p className="text-gray-400 mt-4">
        Demo orders — changes are temporary.
      </p>

    </div>
  );
}

export default Orders;
