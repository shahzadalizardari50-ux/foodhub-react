
import { createContext, useState } from "react";

export const AuthContext = createContext(null);

// Demo accounts for learning only
const demoUsers = [
  {
    id: 1,
    name: "Shahzad",
    email: "admin@foodhub.com",
    password: "admin123",
    role: "admin"
  },
  {
    id: 2,
    name: "Ahmed",
    email: "customer@foodhub.com",
    password: "customer123",
    role: "customer"
  }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const isLoggedIn = !!user;

  function login(email, password) {
    const foundUser = demoUsers.find(
      item =>
        item.email === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: "Invalid email or password"
      };
    }

    // Do not include password in shared user state
    const userData = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role
    };

    setUser(userData);

    return {
      success: true,
      user: userData
    };
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
