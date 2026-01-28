import React, { useContext } from "react";
import { MyStore } from "../MyContext";

const Navigation = () => {
  let { toggle, setToggle } = useContext(MyStore);

  return (
    <div className="h-full bg-black text-white flex flex-col gap-6 p-6">

      <h1 className="text-2xl font-bold text-center mb-10">
        Store
      </h1>

      {/* Create */}
      <button
        onClick={() => setToggle("create")}
        className={`py-3 rounded-xl transition-all ${
          toggle === "create"
            ? "bg-green-600 text-white"
            : "border border-green-600 text-green-600"
        }`}
      >
        Create Product
      </button>

      {/* Products */}
      <button
        onClick={() => setToggle("products")}
        className={`py-3 rounded-xl transition-all ${
          toggle === "products"
            ? "bg-white text-black"
            : "border border-white text-white"
        }`}
      >
        Products
      </button>

      {/* Cart */}
      <button
        onClick={() => setToggle("cart")}
        className={`py-3 rounded-xl transition-all ${
          toggle === "cart"
            ? "bg-red-600 text-white"
            : "border border-red-600 text-red-600"
        }`}
      >
        Cart
      </button>

    </div>
  );
};

export default Navigation;
