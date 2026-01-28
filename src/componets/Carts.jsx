import React, { useContext } from "react";
import { MyStore } from "../MyContext";

const Carts = () => {
  let { cart, setCart } = useContext(MyStore);

  const removeItem = (index) => {
    let updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  if (!cart.length) {
    return (
      <div className="flex justify-center items-center h-full w-full">
        <h1 className="text-3xl">No items in cart</h1>
      </div>
    );
  }

  return (
    <div className="flex gap-5 flex-wrap">
      {cart.map((item, index) => (
        <div key={index} className="p-4 border rounded-xl w-[25%]">
          <img src={item.url} className="w-full h-40 mb-3" />
          <h4>{item.productName}</h4>
          <p>{item.price}</p>

          <button
            onClick={() => removeItem(index)}
            className="w-full mt-3 py-2 rounded-xl bg-red-600 text-white"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Carts;
