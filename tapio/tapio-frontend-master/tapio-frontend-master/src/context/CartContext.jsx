import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const storedCart = localStorage.getItem("cartItems");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i._id === product._id);
      if (exists) {
        return prev.map((i) =>
          i._id === product._id
            ? { ...i, quantity: i.quantity + (product.quantity || 1) }
            : i
        );
      }
      return [...prev, { ...product, quantity: product.quantity || 1 }];
    });
  };

  const setItemQuantity = (_id, quantity) => {
    setCartItems((prev) =>
      prev.map((i) =>
        i._id === _id ? { ...i, quantity: Math.max(1, quantity) } : i
      )
    );
  };

  const updateQuantity = (_id, change) => {
    setCartItems((prev) =>
      prev.map((i) =>
        i._id === _id
          ? { ...i, quantity: Math.max(1, i.quantity + change) }
          : i
      )
    );
  };

  const removeItem = (_id) => {
    setCartItems((prev) => prev.filter((i) => i._id !== _id));
  };

  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);
  const subtotal = cartItems.reduce(
    (s, i) => s + (i.unitPrice || i.price || 0) * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        setItemQuantity,
        removeItem,
        cartCount,
        subtotal,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
