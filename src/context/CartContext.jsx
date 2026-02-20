import { createContext, useContext, useState } from "react";
import { getProductById } from "../data/products";

const CartContext = createContext(null);

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(id) {
    const isExixt = cartItems.find((item) => item.id === id);
    if (isExixt) {
      const currentQuantity = cartItems.find((item) => item.id === id).quantity;
      const updateExistItems = cartItems.map((item) =>
        item.id === id ? { id: item.id, quantity: currentQuantity + 1 } : item,
      );
      setCartItems(updateExistItems);
    } else {
      setCartItems([...cartItems, { id, quantity: 1 }]);
    }
  }

  function getItemsWithProduct() {
    return cartItems
      .map((item) => ({
        ...item,
        product: getProductById(item.id),
      }))
      .filter((item) => item.product);
    // Why use filter method?
  }

  function removeItemCart(id) {
    setCartItems(cartItems.filter((item) => item.id !== id));
  }

  function updateItemQuantity(id, quantity) {
    if (quantity <= 0) {
      removeItemCart(id);
      return;
    }
    setCartItems(
      cartItems.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  }

  function getTotalPrice() {
    const total = cartItems.reduce(
      (total, item) => total + getProductById(item.id).price * item.quantity,
      0,
    );
    return total;
  }

  function clearCartItems() {
    setCartItems([]);
  }

  return (
    <CartContext.Provider
      value={{
        addToCart,
        cartItems,
        getItemsWithProduct,
        updateItemQuantity,
        removeItemCart,
        getTotalPrice,
        clearCartItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  return context;
}
