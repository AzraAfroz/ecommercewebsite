import { useContext } from "react";
import { MyStore } from "./MyContext";
import Navigation from "./componets/Navigation";
import CreateProduct from "./componets/Createproduct";
import Products from "./componets/Product";
import Carts from "./componets/Carts";

const App = () => {
  let { products, toggle, clearProducts } = useContext(MyStore);

  return (
    <div className="h-screen p-5 w-full flex gap-5">
      <div className="w-[20%] border-r-2 border-black/30">
        <Navigation />
      </div>

      <div className="w-[80%]">
        {toggle === "create" && <CreateProduct />}

        {toggle === "products" && (
          <>
            <div className="flex justify-end mb-4">
              <button
                onClick={clearProducts}
                className="px-4 py-2 bg-red-600 text-white rounded-md"
              >
                Reset Products
              </button>
            </div>

            <div className="flex gap-5 flex-wrap">
              {products.length ? (
                products.map((elem, ind) => (
                  <Products key={ind} elem={elem} />
                ))
              ) : (
                <h1 className="text-5xl">No products here..</h1>
              )}
            </div>
          </>
        )}

        {toggle === "cart" && <Carts />}
      </div>
    </div>
  );
};

export default App;
