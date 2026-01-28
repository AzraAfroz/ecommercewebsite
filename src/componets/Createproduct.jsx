import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { MyStore } from "../MyContext";

const CreateProduct = () => {
  let { products, setProducts } = useContext(MyStore);
  let { register, handleSubmit, reset } = useForm();

  let handleFormSubmit = (data) => {
    let updateArr = [...products, data];
    setProducts(updateArr);
    localStorage.setItem("products", JSON.stringify(updateArr));
    reset();
    alert("product created");
  };

  return (
    <div className="h-full w-full flex justify-center items-start pt-10 bg-gray-100">
      <div className="w-[450px] bg-white border rounded-xl p-6 shadow-md">
        
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Create Product
        </h2>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">

          <div>
            <label className="block text-sm mb-1">Product Name</label>
            <input
              {...register("productName")}
              type="text"
              required
              className="w-full border rounded-lg px-3 py-2 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Description</label>
            <textarea
              {...register("description")}
              rows="3"
              required
              className="w-full border rounded-lg px-3 py-2 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Price</label>
            <input
              {...register("price")}
              type="number"
              required
              className="w-full border rounded-lg px-3 py-2 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Category</label>
            <select
              {...register("category")}
              required
              className="w-full border rounded-lg px-3 py-2 outline-none focus:border-black"
            >
              <option value="">Select</option>
              <option value="electronics">Electronics</option>
              <option value="clothing">Clothing</option>
              <option value="books">Books</option>
              <option value="home">Home</option>
              <option value="beauty">Beauty</option>
              <option value="sports">Sports</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Image URL</label>
            <input
              {...register("url")}
              type="url"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:border-black"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-lg mt-4"
          >
            Create Product
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
