import { createContext, useReducer, useEffect } from "react";

// Create Context
export const CartContext = createContext(null);

// Load saved cart
function loadCart() {
  try {
    const savedCart = localStorage.getItem("cart");
    const parsedCart = savedCart ? JSON.parse(savedCart) : [];

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch {
    return [];
  }
}

// Reducer function
function cartReducer(state, action) {
  switch (action.type) {

    // Add food
    case "ADD_TO_CART": {
      const food = action.payload;

      const existingFood = state.find(
        item => item.id === food.id
      );

      if (existingFood) {
        return state.map(item =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...state, { ...food, quantity: 1 }];
    }

    // Remove food
    case "REMOVE_FROM_CART":
      return state.filter(
        food => food.id !== action.payload
      );

    // Increase quantity
    case "INCREASE_QUANTITY":
      return state.map(food =>
        food.id === action.payload
          ? { ...food, quantity: food.quantity + 1 }
          : food
      );

    // Decrease quantity
    case "DECREASE_QUANTITY":
      return state.map(food =>
        food.id === action.payload && food.quantity > 1
          ? { ...food, quantity: food.quantity - 1 }
          : food
      );

    // Clear cart
    case "CLEAR_CART":
      return [];

    // Unknown action
    default:
      return state;
  }
}

// Context Provider
export function CartProvider({ children }) {

  // Manage cart using useReducer
  const [cart, dispatch] = useReducer(
    cartReducer,
    [],
    loadCart
  );

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add food
  function addToCart(food) {
    dispatch({
      type: "ADD_TO_CART",
      payload: food
    });
  }

  // Remove food
  function removeFromCart(id) {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: id
    });
  }

  // Increase quantity
  function increaseQuantity(id) {
    dispatch({
      type: "INCREASE_QUANTITY",
      payload: id
    });
  }

  // Decrease quantity
  function decreaseQuantity(id) {
    dispatch({
      type: "DECREASE_QUANTITY",
      payload: id
    });
  }

  // Clear cart
  function clearCart() {
    dispatch({
      type: "CLEAR_CART"
    });
  }

  // Calculate total quantity
  const totalQuantity = cart.reduce(
    (total, food) => total + food.quantity,
    0
  );

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, food) => total + food.price * food.quantity,
    0
  );

  // Provide shared data
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        totalQuantity,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
}