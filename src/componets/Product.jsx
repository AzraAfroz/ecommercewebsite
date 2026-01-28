import React, { useContext } from "react";
import { MyStore } from "../MyContext";

const Products = ({ elem }) => {
  let { cart, setCart } = useContext(MyStore);

  const addToCart = () => {
    let updatedCart = [...cart, elem];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div className="w-[23%] border rounded-lg overflow-hidden shadow-sm bg-white">

      <div className="h-40 bg-gray-100">
        <img
          src={elem.url}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-3 flex flex-col gap-1">
        <h4 className="font-semibold text-sm truncate">
          {elem.productName}
        </h4>

        <p className="text-xs text-gray-600 line-clamp-2">
          {elem.description}
        </p>

        <p className="font-semibold mt-1">₹ {elem.price}</p>

        <button
          onClick={addToCart}
          className="mt-2 w-full py-2 text-sm rounded-md bg-black text-white"
        >
          Add to cart
        </button>
      </div>

    </div>
  );
};

export default Products;
