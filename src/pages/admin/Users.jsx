
function Users() {
  const users = [
    {
      id: 1,
      name: "Ahmed",
      email: "ahmed@example.com",
      role: "Customer"
    },
    {
      id: 2,
      name: "Ali",
      email: "ali@example.com",
      role: "Customer"
    },
    {
      id: 3,
      name: "Shahzad",
      email: "admin@example.com",
      role: "Admin"
    }
  ];

  return (
    <div>

      <h1 className="text-4xl font-bold mb-2">
        Manage Users
      </h1>

      <p className="text-gray-400 mb-8">
        View registered users and their roles.
      </p>

      <div className="bg-gray-800 rounded-xl overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-900 text-orange-400">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
            </tr>
          </thead>

          <tbody>

            {users.map(user => (
              <tr
                key={user.id}
                className="border-b border-gray-700"
              >
                <td className="p-4">{user.id}</td>

                <td className="p-4 font-semibold">
                  {user.name}
                </td>

                <td className="p-4 text-gray-400">
                  {user.email}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      user.role === "Admin"
                        ? "bg-orange-500/20 text-orange-400"
                        : "bg-green-500/20 text-green-400"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

              </tr>
            ))}

          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Users;
