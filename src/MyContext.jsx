import { useState, createContext } from "react";

export let MyStore = createContext();

export let ContextProvider = ({ children }) => {
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const [toggle, setToggle] = useState("products");

  const clearProducts = () => {
    setProducts([]);
    localStorage.removeItem("products");
  };

  return (
    <MyStore.Provider
      value={{
        products,
        setProducts,
        cart,
        setCart,
        toggle,
        setToggle,
        clearProducts,
      }}
    >
      {children}
    </MyStore.Provider>
  );
};
